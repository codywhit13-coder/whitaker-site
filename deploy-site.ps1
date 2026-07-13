# Deploy the Whitaker Auto Body marketing site to Cloudflare Pages.
# Just edit your files in this folder, then run this script.
$ErrorActionPreference = 'Stop'
$src = "C:\Users\codyw\OneDrive\Documents\WhitakerAutoBody"
$dst = "C:\Users\codyw\OneDrive\Documents\WhitakerAutoBody-deploy"

Write-Host "Preparing files..." -ForegroundColor Cyan
Remove-Item -Recurse -Force $dst -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path $dst | Out-Null
Copy-Item "$src\*.html" $dst
foreach ($d in 'css','images','js') {
    if (Test-Path "$src\$d") { Copy-Item -Recurse "$src\$d" $dst }
}

Write-Host "Deploying to Cloudflare Pages..." -ForegroundColor Cyan
Set-Location $dst
wrangler pages deploy . --project-name=whitaker-site --branch=main --commit-dirty=true

Write-Host ""
Write-Host "Done! Live at https://whitaker-portal.com (give it ~30 seconds)" -ForegroundColor Green
