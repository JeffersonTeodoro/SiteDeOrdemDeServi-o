# Sistema de Ordem de Serviço - Autorizada Técnica

Sistema completo para gestão de autorizada técnica desenvolvido com Next.js, TypeScript, TailwindCSS, Prisma e PostgreSQL.

## 🚀 Funcionalidades

### 🔐 Autenticação
- Login com JWT
- Gestão de usuários
- Controle de permissões por tipo de usuário

### 🏠 Dashboard
- Visão geral das OS abertas, em andamento e concluídas
- Faturamento mensal
- Gráficos e indicadores

### 🛠️ Ordem de Serviço
- Criar nova OS
- Consultar OS
- Listar análises e consertos
- Listar OS em separação
- Agenda de atendimentos

### 📘 Cadastros
- Fábricas
- Famílias de produtos
- Revendas
- Clientes
- Técnicos
- Fornecedores
- Transportadoras
- Itens/Produtos
- Listas básicas (Defeitos, Tipos de Atendimento, Status, etc)

### 💰 Financeiro
- Lançamentos (receitas e despesas)
- Condições de pagamento
- Formas de pagamento

### 📦 Compras
- Entrada de produtos

### 🛒 Vendas
- Nova venda
- Consultar vendas
- Separação de peças
- PDV (Ponto de Venda)

### 📍 Estoque
- Movimentações de estoque
- Depósitos
- Transferências entre depósitos
- Solicitações de movimentação
- Consulta de estoque
- Relatórios

### 📑 Nota Fiscal
- Emissão de NF-e
- Consulta de notas
- Naturezas de operação
- Inutilização
- Exportação

### ⚙️ Configurações
- Dados da empresa
- Configurações de NF-e
- Formulário de OS

### 📊 Relatórios
- OS pendentes
- OS com peças
- Desempenho de técnicos
- Evolução das OS
- Estoque
- Vendas

## 📋 Pré-requisitos

- Node.js 18+ 
- PostgreSQL 14+
- npm ou yarn

## 🔧 Instalação

1. **Clone o repositório ou use a pasta atual:**
```bash
cd c:\SiteDeOrdemDeServiço
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure as variáveis de ambiente:**
```bash
# Copie o arquivo de exemplo
copy .env.example .env

# Edite o arquivo .env com suas configurações
# - Configure a URL do PostgreSQL
# - Configure a chave JWT_SECRET
```

4. **Configure o banco de dados:**
```bash
# Gerar cliente Prisma
npm run prisma:generate

# Criar as tabelas no banco
npm run prisma:push

# Ou usar migrations (recomendado para produção)
npm run prisma:migrate

# Popular banco com dados iniciais
npx tsx prisma/seed.ts
```

## 🚀 Executando o Projeto

### Desenvolvimento
```bash
npm run dev
```

Acesse: http://localhost:3000

**Login padrão:**
- Email: admin@sistema.com
- Senha: admin123

### Produção

```bash
# Build
npm run build

# Iniciar
npm start
```

## 🗃️ Estrutura do Projeto

```
c:\SiteDeOrdemDeServiço\
├── prisma/
│   ├── schema.prisma          # Schema do banco de dados
│   └── seed.ts                # Dados iniciais
├── src/
│   ├── app/
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # Autenticação
│   │   │   ├── usuarios/      # Usuários
│   │   │   ├── ordens-servico/# Ordens de Serviço
│   │   │   ├── clientes/      # Clientes
│   │   │   ├── vendas/        # Vendas
│   │   │   ├── itens/         # Itens
│   │   │   ├── lancamentos/   # Financeiro
│   │   │   ├── estoque/       # Estoque
│   │   │   └── notas-fiscais/ # Notas Fiscais
│   │   ├── dashboard/         # Dashboard
│   │   ├── os/                # Páginas de OS
│   │   ├── cadastros/         # Páginas de cadastros
│   │   ├── login/             # Login
│   │   ├── layout.tsx         # Layout raiz
│   │   └── page.tsx           # Página inicial
│   ├── components/            # Componentes React
│   │   ├── Layout.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Table.tsx
│   │   └── Badge.tsx
│   ├── lib/
│   │   ├── prisma.ts          # Cliente Prisma
│   │   ├── auth.ts            # Funções de autenticação
│   │   ├── bcrypt.ts          # Hash de senhas
│   │   └── utils.ts           # Utilitários
│   └── middleware.ts          # Middleware de autenticação
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── .env.example
```

## 🗄️ Banco de Dados

O sistema utiliza PostgreSQL com Prisma ORM. O schema inclui:

- **Autenticação:** Usuários com diferentes níveis de acesso
- **Cadastros:** Clientes, Técnicos, Fornecedores, Itens, etc
- **Ordem de Serviço:** OS completas com itens, status e histórico
- **Vendas:** Vendas com itens e formas de pagamento
- **Financeiro:** Lançamentos, formas e condições de pagamento
- **Estoque:** Movimentações, depósitos e transferências
- **Nota Fiscal:** NF-e com naturezas de operação
- **Configurações:** Empresa, NF-e, OS

## 🔑 Autenticação

O sistema utiliza JWT (JSON Web Tokens) para autenticação:
- Token gerado no login
- Validade de 7 dias
- Middleware protege rotas privadas
- Diferentes níveis de acesso: ADMIN, GERENTE, OPERADOR, TECNICO, VENDEDOR

## 📱 API Routes

Todas as APIs seguem padrão REST:

- `GET /api/[recurso]` - Listar
- `POST /api/[recurso]` - Criar
- `GET /api/[recurso]/[id]` - Buscar por ID
- `PUT /api/[recurso]/[id]` - Atualizar
- `DELETE /api/[recurso]/[id]` - Excluir

Autenticação via header:
```
Authorization: Bearer {token}
```

## 🎨 Interface

- **TailwindCSS** para estilização
- **Lucide React** para ícones
- Layout responsivo
- Sidebar com menu completo
- Componentes reutilizáveis

## 📦 Scripts Disponíveis

```bash
npm run dev              # Desenvolvimento
npm run build            # Build para produção
npm start                # Iniciar produção
npm run lint             # Lint do código
npm run prisma:generate  # Gerar cliente Prisma
npm run prisma:migrate   # Executar migrations
npm run prisma:studio    # Abrir Prisma Studio
npm run prisma:push      # Push schema para banco
```

## 🔒 Segurança

- Senhas hasheadas com bcrypt
- JWT para sessões
- Middleware de autenticação
- Validação de dados
- Proteção contra SQL injection (Prisma)

## 📝 Validações

O sistema inclui validações em:
- Campos obrigatórios
- Formato de email
- CPF/CNPJ únicos
- Estoque mínimo
- Datas
- Valores monetários

## 🐛 Debug

Para debugar o Prisma:
```bash
# Ver queries SQL
DATABASE_URL="..." npx prisma studio
```

## 📄 Licença

Este projeto é privado e de uso interno.

## 👥 Suporte

Para suporte, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ usando Next.js, TypeScript, TailwindCSS e Prisma**
