# Script de Setup Automático
# Execute: .\setup.ps1

Write-Host "🚀 Iniciando setup do Sistema de Ordem de Serviço..." -ForegroundColor Green
Write-Host ""

# Verificar Node.js
Write-Host "Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js não encontrado. Por favor, instale o Node.js 18+ primeiro." -ForegroundColor Red
    exit 1
}

# Verificar npm
Write-Host "Verificando npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✅ npm encontrado: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm não encontrado." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Instalando dependências..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao instalar dependências" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dependências instaladas com sucesso!" -ForegroundColor Green
Write-Host ""

# Verificar se .env existe
if (!(Test-Path ".env")) {
    Write-Host "📝 Criando arquivo .env..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "⚠️  IMPORTANTE: Configure o arquivo .env com suas credenciais!" -ForegroundColor Yellow
    Write-Host "   - DATABASE_URL: URL do PostgreSQL" -ForegroundColor Cyan
    Write-Host "   - JWT_SECRET: Chave secreta forte" -ForegroundColor Cyan
    Write-Host ""
    
    $continuar = Read-Host "Pressione Enter após configurar o .env para continuar..."
}

Write-Host ""
Write-Host "🗄️  Configurando banco de dados..." -ForegroundColor Yellow

# Gerar Prisma Client
Write-Host "Gerando Prisma Client..." -ForegroundColor Yellow
npm run prisma:generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao gerar Prisma Client" -ForegroundColor Red
    exit 1
}

# Push do schema
Write-Host "Criando tabelas no banco..." -ForegroundColor Yellow
npm run prisma:push

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao criar tabelas. Verifique a conexão com o banco." -ForegroundColor Red
    exit 1
}

# Seed
Write-Host "Populando banco com dados iniciais..." -ForegroundColor Yellow
npx tsx prisma/seed.ts

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Aviso: Erro ao popular banco (pode ser normal se já existem dados)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✅ Setup concluído com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "🎉 Sistema pronto para uso!" -ForegroundColor Green
Write-Host ""
Write-Host "Para iniciar o servidor de desenvolvimento:" -ForegroundColor Cyan
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Acesse: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Login padrão:" -ForegroundColor Yellow
Write-Host "  Email: admin@sistema.com" -ForegroundColor White
Write-Host "  Senha: admin123" -ForegroundColor White
Write-Host ""

$iniciar = Read-Host "Deseja iniciar o servidor agora? (S/N)"
if ($iniciar -eq "S" -or $iniciar -eq "s") {
    Write-Host ""
    Write-Host "🚀 Iniciando servidor..." -ForegroundColor Green
    npm run dev
}
