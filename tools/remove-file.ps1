<#
  remove-file.ps1: delete one file from the live website on GitHub Pages.

  Usage:  powershell -ExecutionPolicy Bypass -File .\tools\remove-file.ps1 -Path assets/video/name.mp4

  Also delete the same file from this folder, or publish.ps1 will upload it again next time.
  You will be asked for a GitHub token (read securely, never saved or printed).
#>
param(
  [Parameter(Mandatory = $true)][string]$Path,
  [string]$RepoName = ""
)
$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Path = $Path.Replace('\', '/').TrimStart('/')

$sec = Read-Host "Paste your GitHub token (input hidden)" -AsSecureString
$tok = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
$H = @{ Authorization = "Bearer $tok"; Accept = "application/vnd.github+json"; "X-GitHub-Api-Version" = "2022-11-28"; "User-Agent" = "academic-site-publisher" }
function Api($method, $path, $body) {
  $p = @{ Method = $method; Uri = "https://api.github.com$path"; Headers = $H }
  if ($body) { $p.Body = ($body | ConvertTo-Json -Depth 6); $p.ContentType = "application/json" }
  Invoke-RestMethod @p
}

$login = (Api GET "/user" $null).login
if (-not $RepoName) { $RepoName = "$login.github.io" }
Write-Host "Signed in to GitHub as $login" -ForegroundColor Cyan

$url = "/repos/$login/$RepoName/contents/" + [uri]::EscapeUriString($Path)
try { $cur = Api GET $url $null } catch { Write-Host "Not on the site (already deleted?): $Path" -ForegroundColor Yellow; $tok = $null; return }
Api DELETE $url @{ message = "Remove $Path"; sha = $cur.sha } | Out-Null
$tok = $null
Write-Host "  deleted $Path" -ForegroundColor Green
Write-Host "The live site updates in 1-2 minutes."
