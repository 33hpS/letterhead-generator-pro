# 🚀 Production Deployment Script - PowerShell Edition
param(
    [switch]$SkipBuild,
    [switch]$Verbose
)

Write-Host "🏗️ Создаем production билд..." -ForegroundColor Cyan
if (-not $SkipBuild) {
    npm run build
}

Write-Host "📊 Анализируем размер билда..." -ForegroundColor Cyan
try {
    npx bundlesize
} catch {
    Write-Host "⚠️ bundlesize не настроен" -ForegroundColor Yellow
}

Write-Host "🚀 Деплоим на Cloudflare Pages..." -ForegroundColor Cyan
$packageJson = Get-Content "package.json" | ConvertFrom-Json
$projectName = $packageJson.name

wrangler pages publish build --project-name="$projectName"

Write-Host "✅ Деплой завершен успешно!" -ForegroundColor Green
Write-Host "🌐 Ваше приложение доступно по адресу: https://$projectName.pages.dev" -ForegroundColor Green
