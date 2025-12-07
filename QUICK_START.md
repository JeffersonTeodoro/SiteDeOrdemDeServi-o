# 🚀 Guia Rápido de Início

## Instalação Rápida

### 1. Instale as dependências
```bash
npm install
```

### 2. Configure o banco de dados

Crie um banco PostgreSQL e copie a URL de conexão.

```bash
# Copie o arquivo de exemplo
copy .env.example .env
```

Edite o arquivo `.env` e configure:
```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/ordem_servico?schema=public"
JWT_SECRET="sua-chave-secreta-forte"
```

### 3. Inicialize o banco de dados

```bash
# Gerar cliente Prisma
npm run prisma:generate

# Criar as tabelas
npm run prisma:push

# Popular com dados iniciais
npx tsx prisma/seed.ts
```

### 4. Inicie o servidor

```bash
npm run dev
```

Acesse: http://localhost:3000

**Login padrão:**
- Email: `admin@sistema.com`
- Senha: `admin123`

## 📝 Comandos Principais

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build
npm start

# Prisma
npm run prisma:studio    # Interface visual do banco
npm run prisma:migrate   # Criar migration
npm run prisma:push      # Sincronizar schema
```

## 🗂️ Estrutura Básica

```
src/
├── app/
│   ├── api/          # APIs (backend)
│   ├── dashboard/    # Página do dashboard
│   ├── os/           # Páginas de OS
│   └── cadastros/    # Páginas de cadastros
├── components/       # Componentes React
└── lib/             # Utilitários
```

## 🔑 Funcionalidades Principais

✅ Autenticação JWT
✅ Ordem de Serviço completa
✅ Cadastros (Clientes, Técnicos, Itens, etc)
✅ Vendas e PDV
✅ Controle de Estoque
✅ Financeiro
✅ Notas Fiscais
✅ Relatórios
✅ Dashboard com indicadores

## 📱 Testando a API

Use o Insomnia/Postman ou curl:

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sistema.com","senha":"admin123"}'

# Buscar OS (use o token retornado)
curl http://localhost:3000/api/ordens-servico \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

## 🐛 Problemas Comuns

**Erro de conexão com banco:**
- Verifique se o PostgreSQL está rodando
- Confirme a URL no `.env`

**Token inválido:**
- Limpe o localStorage do navegador
- Faça login novamente

**Erro ao iniciar:**
```bash
# Limpe e reinstale
rm -rf node_modules .next
npm install
```

## 📚 Documentação Completa

- `README.md` - Documentação completa
- `API_DOCUMENTATION.md` - Guia das APIs
- `DEVELOPMENT_GUIDE.md` - Guia de desenvolvimento

## 🆘 Suporte

Para problemas, consulte os arquivos de documentação ou entre em contato com a equipe de desenvolvimento.

---

**Pronto para começar! 🎉**
