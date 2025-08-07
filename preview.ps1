# 🔍 Preview Deployment Script - PowerShell Edition
Write-Host "🏗️ Создаем preview билд..." -ForegroundColor Cyan
npm run build

Write-Host "🔍 Создаем preview версию..." -ForegroundColor Cyan
$packageJson = Get-Content "package.json" | ConvertFrom-Json
$projectName = $packageJson.name

wrangler pages publish build --project-name="$projectName" --env=preview

Write-Host "✅ Preview деплой завершен!" -ForegroundColor Green
