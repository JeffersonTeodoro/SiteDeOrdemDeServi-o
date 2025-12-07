# 🔧 Guia de Solução de Problemas

## Problemas Comuns e Soluções

### 🔴 Erro: "Cannot find module '@prisma/client'"

**Causa:** Prisma Client não foi gerado.

**Solução:**
```bash
npm run prisma:generate
```

### 🔴 Erro: "P1001: Can't reach database server"

**Causa:** Banco de dados não está acessível ou URL de conexão incorreta.

**Soluções:**
1. Verifique se o PostgreSQL está rodando:
```bash
# Windows
Get-Service postgresql*

# Linux/Mac
sudo service postgresql status
```

2. Verifique a URL no arquivo `.env`:
```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/ordem_servico"
```

3. Teste a conexão:
```bash
psql -U usuario -d ordem_servico
```

### 🔴 Erro: "JWT malformed" ou "Token inválido"

**Causa:** Token expirado ou inválido.

**Solução:**
```javascript
// Limpar localStorage no navegador
localStorage.clear();
// Fazer login novamente
```

### 🔴 Erro: "EADDRINUSE: address already in use :::3000"

**Causa:** Porta 3000 já está em uso.

**Soluções:**

**Windows:**
```powershell
# Encontrar processo na porta 3000
netstat -ano | findstr :3000

# Matar processo (substitua PID pelo número encontrado)
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
# Encontrar e matar processo
lsof -ti:3000 | xargs kill -9
```

**Alternativa:** Use outra porta:
```bash
PORT=3001 npm run dev
```

### 🔴 Erro: "Module not found: Can't resolve '@/...'

**Causa:** Paths do TypeScript não configurados corretamente.

**Solução:**
1. Verifique `tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

2. Reinicie o servidor:
```bash
npm run dev
```

### 🔴 Erro: "Error: P2002: Unique constraint failed"

**Causa:** Tentativa de criar registro com valor único que já existe (email, CPF, etc).

**Solução:**
- Verifique se o registro já existe no banco
- Use dados diferentes
- Se necessário, delete o registro existente

### 🔴 Erro ao fazer login: "Credenciais inválidas"

**Soluções:**

1. Verifique se o usuário admin foi criado:
```bash
npx tsx prisma/seed.ts
```

2. Tente com as credenciais padrão:
   - Email: `admin@sistema.com`
   - Senha: `admin123`

3. Se ainda não funcionar, crie usuário manualmente:
```bash
npm run prisma:studio
```
Vá em `usuarios` e crie um novo com senha hasheada.

### 🔴 Página em branco ou erro 404

**Causa:** Arquivo de página não existe ou rota incorreta.

**Soluções:**
1. Verifique se o arquivo existe em `src/app/`
2. Reinicie o servidor:
```bash
npm run dev
```

3. Limpe cache do Next.js:
```bash
rm -rf .next
npm run dev
```

### 🔴 Estilos do Tailwind não aparecem

**Causa:** TailwindCSS não configurado corretamente.

**Solução:**
1. Verifique `tailwind.config.ts`:
```typescript
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',
]
```

2. Verifique `globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

3. Reinicie o servidor.

### 🔴 Erro: "bcrypt not working"

**Causa:** bcrypt não compilado corretamente.

**Solução:**
```bash
npm uninstall bcryptjs
npm install bcryptjs
npm rebuild
```

### 🔴 Build falha: "Type error: ..."

**Causa:** Erros de TypeScript.

**Solução:**
1. Execute verificação de tipos:
```bash
npx tsc --noEmit
```

2. Corrija os erros apontados.

3. Se quiser fazer build ignorando erros (não recomendado):
```json
// next.config.js
module.exports = {
  typescript: {
    ignoreBuildErrors: true,
  },
}
```

### 🔴 Prisma Migration falha

**Causa:** Schema incompatível ou banco com dados.

**Soluções:**

**Desenvolvimento (perde dados):**
```bash
npm run prisma:push
```

**Produção (mantém dados):**
```bash
# Criar migration
npx prisma migrate dev --name nome_da_migration

# Aplicar
npx prisma migrate deploy
```

**Reset completo (CUIDADO - perde todos os dados):**
```bash
npx prisma migrate reset
```

### 🔴 Imagens não carregam

**Causa:** Configuração de domínios de imagem no Next.js.

**Solução:**
```javascript
// next.config.js
module.exports = {
  images: {
    domains: ['localhost', 'seu-dominio.com'],
  },
}
```

### 🔴 CORS Error

**Causa:** Frontend e backend em domínios diferentes.

**Solução:**
Crie `src/middleware.ts`:
```typescript
export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  
  return response
}
```

### 🔴 Performance lenta

**Soluções:**

1. **Otimizar queries do Prisma:**
```typescript
// Usar select para trazer só campos necessários
const users = await prisma.usuario.findMany({
  select: { id: true, nome: true, email: true }
})
```

2. **Adicionar índices no banco:**
```prisma
model Usuario {
  email String @unique
  @@index([email])
}
```

3. **Usar paginação:**
```typescript
const items = await prisma.item.findMany({
  take: 20,
  skip: page * 20
})
```

4. **Cache com Redis (avançado):**
```bash
npm install redis
```

### 🔴 Erro de memória: "JavaScript heap out of memory"

**Causa:** Node.js sem memória suficiente.

**Solução:**
```bash
# Temporário
set NODE_OPTIONS=--max_old_space_size=4096
npm run dev

# Ou adicione no package.json
"scripts": {
  "dev": "NODE_OPTIONS='--max_old_space_size=4096' next dev"
}
```

## 🔍 Debug Avançado

### Ver queries do Prisma
```typescript
// src/lib/prisma.ts
export const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
})
```

### Ver variáveis de ambiente
```typescript
console.log('DATABASE_URL:', process.env.DATABASE_URL)
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✓ Set' : '✗ Not set')
```

### Debug no VS Code

Crie `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev"
    }
  ]
}
```

### Logs estruturados
```typescript
// src/lib/logger.ts
export const logger = {
  error: (message: string, data?: any) => {
    console.error(`[ERROR] ${message}`, data)
  },
  info: (message: string, data?: any) => {
    console.log(`[INFO] ${message}`, data)
  },
}
```

## 🆘 Quando Pedir Ajuda

Se nenhuma solução funcionou:

1. **Colete informações:**
   - Mensagem de erro completa
   - Versões: Node.js, npm, PostgreSQL
   - Sistema operacional
   - Passos para reproduzir

2. **Verifique logs:**
   - Console do navegador (F12)
   - Terminal do servidor
   - Logs do PostgreSQL

3. **Crie issue no GitHub** (se aplicável) com:
   - Descrição do problema
   - Informações coletadas
   - O que já tentou

## 📚 Recursos Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Troubleshooting](https://www.prisma.io/docs/guides/performance-and-optimization/connection-management)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Stack Overflow](https://stackoverflow.com/)

## 🔄 Reset Completo

**⚠️ ÚLTIMO RECURSO - Perde todos os dados:**

```bash
# Parar servidor
# Deletar tudo
rm -rf node_modules .next

# Reinstalar
npm install

# Resetar banco
npx prisma migrate reset

# Gerar client
npm run prisma:generate

# Popular
npx tsx prisma/seed.ts

# Iniciar
npm run dev
```
