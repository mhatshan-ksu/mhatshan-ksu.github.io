# Adds the author bar (Dr. Hatshan's photo + "Prepared and developed by") to the top of each tool in apps/.
# Safe to run again: an existing bar is replaced, not duplicated.
# Use after replacing a tool with a newer version:
#   powershell -ExecutionPolicy Bypass -File .\tools\add-author-bar.ps1
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Apps = Join-Path $Root "apps"

$css = @'
<style id="mhb-style">
:root{--bh:60px}
.mhb{box-sizing:border-box;height:var(--bh);display:flex;align-items:center;justify-content:center;gap:12px;padding:0 16px;background:#0a3d55;color:#F3F1EA;font-family:"IBM Plex Sans Arabic","IBM Plex Sans","Segoe UI",Tahoma,Arial,sans-serif;font-size:14.5px;line-height:1.3;position:relative;z-index:30}
.mhb--fixed{position:fixed;top:0;left:0;right:0}
.mhb__me{position:relative;flex:none;width:44px;height:44px;margin:0}
.mhb__orbit{position:absolute;inset:-7%;width:114%;height:114%;overflow:visible;animation:mhb-spin 120s linear infinite}
.mhb__orbit>circle{fill:none;stroke:rgba(243,241,234,.28);stroke-width:4}
.mhb__orbit polygon{fill:none;stroke:#3FA9DA;stroke-width:5;opacity:.75}
.mhb__atoms circle{fill:#0a3d55;stroke:#3FA9DA;stroke-width:7}
@keyframes mhb-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.mhb__orbit{animation:none}}
.mhb__frame{position:absolute;inset:9%;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(243,241,234,.35)}
.mhb__frame img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 30%;transform:scale(1.04)}
.mhb a{color:#fff;font-weight:600;text-decoration:none;border-bottom:2px solid #3FA9DA}
.mhb a:hover,.mhb a:focus-visible{color:#BFE4F5}
.mhb__en{display:none}
html:lang(en) .mhb__ar{display:none}
html:lang(en) .mhb__en{display:inline}
@media (max-width:620px){:root{--bh:54px}.mhb{font-size:13px;gap:10px}.mhb__me{width:38px;height:38px}}
/* 3D Lab Explorer: keep the full-height workspace within the screen */
@media (min-width:981px){.workspace{height:calc(100dvh - 86px - var(--bh))!important}}
</style>
'@

function New-Bar([bool]$fixed) {
  $cls = if ($fixed) { "mhb mhb--fixed" } else { "mhb" }
  return @"
<!-- mhb:start (author bar, added by tools/add-author-bar.ps1) -->
$css<div class="$cls" role="note">
  <figure class="mhb__me" aria-hidden="true"><svg class="mhb__orbit" viewBox="0 0 400 400"><circle cx="200" cy="200" r="192"/><polygon points="200,8 366.3,104 366.3,296 200,392 33.7,296 33.7,104"/><g class="mhb__atoms"><circle cx="200" cy="8" r="14"/><circle cx="366.3" cy="104" r="14"/><circle cx="366.3" cy="296" r="14"/><circle cx="200" cy="392" r="14"/><circle cx="33.7" cy="296" r="14"/><circle cx="33.7" cy="104" r="14"/></g></svg><span class="mhb__frame"><img src="../../assets/img/profile.jpg" width="476" height="476" alt=""></span></figure>
  <span class="mhb__ar" lang="ar" dir="rtl">إعداد وتطوير <a href="../../?lang=ar">د. محمد رافع بن هتشان</a></span>
  <span class="mhb__en" lang="en" dir="ltr">Developed by <a href="../../">Dr. Mohammad Rafe Hatshan</a></span>
</div>
<!-- mhb:end -->
"@
}

# The Thinner Case fills the screen with a fixed header; its own --bh hook makes room for a fixed bar.
$tools = @(
  @{ dir = "3d-lab-explorer"; fixed = $false },
  @{ dir = "uv-vis-lab";      fixed = $false },
  @{ dir = "thinner-case";    fixed = $true  }
)
$utf8 = New-Object Text.UTF8Encoding($false)
foreach ($t in $tools) {
  $p = Join-Path $Apps (Join-Path $t.dir "index.html")
  if (-not (Test-Path $p)) { Write-Host "  skipped $($t.dir) (no index.html)"; continue }
  $s = [IO.File]::ReadAllText($p, [Text.Encoding]::UTF8)
  $s = [regex]::Replace($s, '(?s)<!-- mhb:start.*?<!-- mhb:end -->\r?\n?', '')
  $m = [regex]::Match($s, '<body[^>]*>')
  if (-not $m.Success) { throw "No <body> tag in $p" }
  $s = $s.Substring(0, $m.Index + $m.Length) + "`n" + (New-Bar $t.fixed) + $s.Substring($m.Index + $m.Length)
  [IO.File]::WriteAllText($p, $s, $utf8)
  Write-Host "  author bar added: apps/$($t.dir)/"
}
