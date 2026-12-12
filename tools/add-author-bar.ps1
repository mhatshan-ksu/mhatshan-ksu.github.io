# Adds the author bar ("Developed by Feras Khalid Alwetaid", with his photo, per Dr. Hatshan 2026-12-12) to the top of each tool in apps/.
# Safe to run again: an existing bar is replaced, not duplicated.
# Use after replacing a tool with a newer version:
#   powershell -ExecutionPolicy Bypass -File .\tools\add-author-bar.ps1
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Apps = Join-Path $Root "apps"

$css = @'
<style id="mhb-style">
:root{--bh:48px}
.mhb{box-sizing:border-box;height:var(--bh);display:flex;align-items:center;justify-content:center;gap:12px;padding:0 16px;background:#0a3d55;color:#F3F1EA;font-family:"IBM Plex Sans Arabic","IBM Plex Sans","Segoe UI",Tahoma,Arial,sans-serif;font-size:14.5px;line-height:1.3;position:relative;z-index:30}
.mhb--fixed{position:fixed;top:0;left:0;right:0}
.mhb a{color:#fff;font-weight:600;text-decoration:none;border-bottom:2px solid #3FA9DA}
.mhb a:hover,.mhb a:focus-visible{color:#BFE4F5}
.mhb__pic{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 2px #3FA9DA}
.mhb__en{display:none}
html:lang(en) .mhb__ar{display:none}
html:lang(en) .mhb__en{display:inline}
@media (max-width:620px){:root{--bh:46px}.mhb{font-size:13px;gap:10px}.mhb__pic{width:30px;height:30px}}
/* 3D Lab Explorer: keep the full-height workspace within the screen */
@media (min-width:981px){.workspace{height:calc(100dvh - 86px - var(--bh))!important}}
</style>
'@

function New-Bar([bool]$fixed) {
  $cls = if ($fixed) { "mhb mhb--fixed" } else { "mhb" }
  return @"
<!-- mhb:start (author bar, added by tools/add-author-bar.ps1) -->
$css<div class="$cls" role="note">
  <img class="mhb__pic" src="../../assets/img/team/feras-alwetaid.jpg" width="34" height="34" alt="">
  <span class="mhb__ar" lang="ar" dir="rtl">إعداد وتطوير <a href="https://www.linkedin.com/in/falwetaid" target="_blank" rel="noopener noreferrer">أ. فراس خالد الوتيد</a></span>
  <span class="mhb__en" lang="en" dir="ltr">Developed by <a href="https://www.linkedin.com/in/falwetaid" target="_blank" rel="noopener noreferrer">Feras Khalid Alwetaid</a></span>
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
