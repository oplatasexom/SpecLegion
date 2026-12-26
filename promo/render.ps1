$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path $root "out"
New-Item -ItemType Directory -Force $out | Out-Null
$prof = Join-Path $env:TEMP "promo-edge-render"
$page = "file:///" + ((Join-Path $root "promo.html") -replace '\\', '/')

$formats = @(
  @{ f = 'wide';   w = 1000; h = 601;  name = 'wide-2000x1202' },
  @{ f = 'square'; w = 1000; h = 1000; name = 'square-2000x2000' },
  @{ f = 'f43';    w = 1000; h = 750;  name = 'upwork-2000x1500' }
)
foreach ($lang in @('en', 'ru')) {
  foreach ($x in $formats) {
    $file = Join-Path $out "speclegion-$($x.name)-$lang.png"
    & $edge --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files `
      --user-data-dir=$prof --force-device-scale-factor=2 `
      "--window-size=$($x.w),$($x.h)" --virtual-time-budget=8000 `
      "--screenshot=$file" "$($page)?f=$($x.f)&lang=$lang" 2>$null | Out-Null
    if (Test-Path $file) { "ok  $file" } else { "FAIL $file" }
  }
}
