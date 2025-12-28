# PowerShell script to generate NestJS modules for all Prisma models

$models = @(
    "users",
    "addresses",
    "categories",
    "products",
    "addons",
    "addon-options",
    "carts",
    "cart-items",
    "orders",
    "order-items",
    "payments",
    "shipping-info",
    "product-reviews",
    "favourites"
)

Write-Host "Generating NestJS modules for all models..." -ForegroundColor Green
Write-Host ""

foreach ($model in $models) {
    Write-Host "Generating: $model" -ForegroundColor Cyan
    nest g resource modules/$model --no-spec
    Write-Host ""
}

Write-Host "✓ All modules generated successfully!" -ForegroundColor Green
