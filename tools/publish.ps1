<#
  publish.ps1: create or update the website on GitHub Pages. No Git installation needed.

  First time:   powershell -ExecutionPolicy Bypass -File .\tools\publish.ps1
  After edits:  run the same command again; only changed files are uploaded.

  You will be asked for a GitHub token (it is read securely, never saved or printed).
  Create one at https://github.com/settings/tokens/new  (classic token, scope: repo, expiry 7 days).
#>
param(
  [string]$RepoName = "",          # leave empty: uses <username>.github.io if free, else "academic-website"
  [string]$Message  = "Update academic website"
)
$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Root = Split-Path -Parent $PSScriptRoot

$sec = Read-Host "Paste your GitHub token (input hidden)" -AsSecureString
$tok = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
$H = @{ Authorization = "Bearer $tok"; Accept = "application/vnd.github+json"; "X-GitHub-Api-Version" = "2022-11-28"; "User-Agent" = "academic-site-publisher" }
function Api($method, $path, $body) {
  $p = @{ Method = $method; Uri = "https://api.github.com$path"; Headers = $H }
  if ($body) { $p.Body = ($body | ConvertTo-Json -Depth 6); $p.ContentType = "application/json" }
  Invoke-RestMethod @p
}
function Exists($path) { try { Api GET $path $null | Out-Null; $true } catch { $false } }

$login = (Api GET "/user" $null).login
Write-Host "Signed in to GitHub as $login" -ForegroundColor Cyan

if (-not $RepoName) {
  $RepoName = "$login.github.io"
  # Use a different name only if <user>.github.io already holds some other, non-empty site.
  if ((Exists "/repos/$login/$RepoName/contents/") -and -not (Exists "/repos/$login/$RepoName/contents/content/site.js")) { $RepoName = "academic-website" }
}
$isUserSite = $RepoName -ieq "$login.github.io"
$SiteUrl = if ($isUserSite) { "https://$($login.ToLower()).github.io/" } else { "https://$($login.ToLower()).github.io/$RepoName/" }

if (-not (Exists "/repos/$login/$RepoName")) {
  Write-Host "Creating public repository $login/$RepoName ..."
  Api POST "/user/repos" @{ name = $RepoName; description = "Personal academic website of Dr. Mohammad Rafe Hatshan, Department of Chemistry, King Saud University"; homepage = $SiteUrl; has_wiki = $false; has_projects = $false } | Out-Null
  Start-Sleep -Seconds 2
}

# --- Write the live address into the site files (canonical URL, QR code, sitemap) ---
$utf8 = New-Object Text.UTF8Encoding $false
$sitejs = Join-Path $Root "content\site.js"
$t = [IO.File]::ReadAllText($sitejs)
$t = [regex]::Replace($t, '(site:\s*\{\s*url:\s*)"[^"]*"', ('${1}"' + $SiteUrl + '"'))
[IO.File]::WriteAllText($sitejs, $t, $utf8)

$idx = Join-Path $Root "index.html"
$html = [IO.File]::ReadAllText($idx)   # note: PowerShell names are case-insensitive, so never reuse $H here
$html = [regex]::Replace($html, '\s*<link rel="canonical"[^>]*>', '')
$html = [regex]::Replace($html, '\s*<meta property="og:url"[^>]*>', '')
$html = $html.Replace('<meta property="og:type" content="profile">', "<meta property=`"og:type`" content=`"profile`">`n  <meta property=`"og:url`" content=`"$SiteUrl`">")
$html = $html.Replace('<link rel="manifest" href="site.webmanifest">', "<link rel=`"manifest`" href=`"site.webmanifest`">`n  <link rel=`"canonical`" href=`"$SiteUrl`">")
$html = [regex]::Replace($html, '<meta property="og:image" content="[^"]*">', "<meta property=`"og:image`" content=`"$($SiteUrl)assets/img/og-card.jpg`">")
[IO.File]::WriteAllText($idx, $html, $utf8)

$today = (Get-Date).ToString("yyyy-MM-dd")
[IO.File]::WriteAllText((Join-Path $Root "sitemap.xml"), "<?xml version=`"1.0`" encoding=`"UTF-8`"?>`n<urlset xmlns=`"http://www.sitemaps.org/schemas/sitemap/0.9`">`n  <url><loc>$SiteUrl</loc><lastmod>$today</lastmod></url>`n  <url><loc>$($SiteUrl)?lang=ar</loc><lastmod>$today</lastmod></url>`n  <url><loc>$($SiteUrl)lab/</loc><lastmod>$today</lastmod></url>`n</urlset>`n", $utf8)
[IO.File]::WriteAllText((Join-Path $Root "robots.txt"), "User-agent: *`nAllow: /`nSitemap: $($SiteUrl)sitemap.xml`n", $utf8)

# --- Upload files (only those that changed) ---
$skip = '\\(\.git|node_modules)\\'
$files = Get-ChildItem $Root -Recurse -File -Force | Where-Object { $_.FullName -notmatch $skip }
$n = 0
foreach ($f in $files) {
  $rel = $f.FullName.Substring($Root.Length + 1).Replace('\', '/')
  $bytes = [IO.File]::ReadAllBytes($f.FullName)
  $b64 = [Convert]::ToBase64String($bytes)
  $sha = $null
  try {
    $cur = Api GET ("/repos/$login/$RepoName/contents/" + [uri]::EscapeUriString($rel)) $null
    $sha = $cur.sha
    $hdr = [Text.Encoding]::ASCII.GetBytes("blob $($bytes.Length)`0")
    $gitSha = -join ([Security.Cryptography.SHA1]::Create().ComputeHash([byte[]]($hdr + $bytes)) | ForEach-Object { $_.ToString("x2") })
    if ($gitSha -eq $sha) { continue }
  } catch { }
  $body = @{ message = "$Message ($rel)"; content = $b64 }
  if ($sha) { $body.sha = $sha }
  Api PUT ("/repos/$login/$RepoName/contents/" + [uri]::EscapeUriString($rel)) $body | Out-Null
  Write-Host "  uploaded $rel"; $n++
}
Write-Host "$n file(s) uploaded."

# --- Enable GitHub Pages (main branch, root folder) ---
if (-not (Exists "/repos/$login/$RepoName/pages")) {
  Api POST "/repos/$login/$RepoName/pages" @{ source = @{ branch = "main"; path = "/" } } | Out-Null
  Write-Host "GitHub Pages enabled."
}
$tok = $null
Write-Host ""
Write-Host "Repository: https://github.com/$login/$RepoName" -ForegroundColor Green
Write-Host "Live site:  $SiteUrl  (first build takes 1-2 minutes)" -ForegroundColor Green
