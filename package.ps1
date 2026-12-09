$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$manifest = Get-Content -LiteralPath (Join-Path $root 'manifest.json') -Raw | ConvertFrom-Json
$dist = Join-Path $root 'dist'
New-Item -ItemType Directory -Path $dist -Force | Out-Null
$files = @('manifest.json', 'background.js', 'popup.html', 'popup.js', 'popup.css',
    'LICENSE', 'PRIVACY.md', 'icons') | ForEach-Object { Join-Path $root $_ }
$archive = Join-Path $dist "TabCloud-Community-Local-$($manifest.version).zip"
Compress-Archive -LiteralPath $files -DestinationPath $archive -Force
Write-Output $archive
