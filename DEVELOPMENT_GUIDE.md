# Guia de Desenvolvimento

## Estrutura do Projeto

### Convenções de Código

#### Nomenclatura
- **Componentes React:** PascalCase (ex: `Button.tsx`, `Layout.tsx`)
- **Funções/Variáveis:** camelCase (ex: `handleSubmit`, `userData`)
- **Tipos/Interfaces:** PascalCase (ex: `UserData`, `OrderStatus`)
- **Arquivos API:** kebab-case (ex: `ordens-servico`, `notas-fiscais`)

#### Organização de Pastas
```
src/
├── app/              # Páginas e rotas (Next.js App Router)
├── components/       # Componentes reutilizáveis
├── lib/             # Utilitários e configurações
└── middleware.ts    # Middleware global
```

### Como Adicionar Novas Funcionalidades

#### 1. Adicionar Nova Entidade no Banco

1. Edite `prisma/schema.prisma`:
```prisma
model NovaEntidade {
  id        String   @id @default(uuid())
  nome      String
  ativo     Boolean  @default(true)
  criadoEm  DateTime @default(now())
  
  @@map("novas_entidades")
}
```

2. Execute migration:
```bash
npm run prisma:migrate
```

#### 2. Criar API Route

Crie `src/app/api/novas-entidades/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const dados = await prisma.novaEntidade.findMany()
    return NextResponse.json(dados)
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    const resultado = await prisma.novaEntidade.create({ data })
    return NextResponse.json(resultado, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar' }, { status: 500 })
  }
}
```

#### 3. Criar Página Frontend

Crie `src/app/novas-entidades/page.tsx`:
```typescript
'use client'

import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import Card from '@/components/Card'
import Button from '@/components/Button'
import axios from 'axios'

export default function NovasEntidadesPage() {
  const [dados, setDados] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    carregarDados()
  }, [])

  const carregarDados = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/novas-entidades', {
        headers: { Authorization: `Bearer ${token}` },
      })
      setDados(response.data)
    } catch (error) {
      console.error('Erro:', error)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Novas Entidades</h1>
        <Card>
          {/* Seu conteúdo aqui */}
        </Card>
      </div>
    </Layout>
  )
}
```

#### 4. Adicionar no Menu

Edite `src/components/Sidebar.tsx` e adicione no array `menuItems`:
```typescript
{
  title: 'Novas Entidades',
  icon: Package, // Escolha um ícone
  href: '/novas-entidades'
}
```

### Padrões de Código

#### Tratamento de Erros
```typescript
try {
  // código
} catch (error) {
  console.error('Descrição do erro:', error)
  // Mostrar mensagem ao usuário
  alert('Mensagem amigável')
}
```

#### Validações
```typescript
// No formulário
if (!campo) {
  setErro('Campo obrigatório')
  return
}

// Na API
if (!data.campo) {
  return NextResponse.json(
    { error: 'Campo obrigatório' },
    { status: 400 }
  )
}
```

#### Formatação de Dados
Use as funções em `src/lib/utils.ts`:
```typescript
import { formatCurrency, formatDate, formatCPF } from '@/lib/utils'

const precoFormatado = formatCurrency(1234.56) // R$ 1.234,56
const dataFormatada = formatDate(new Date()) // 05/12/2023
const cpfFormatado = formatCPF('12345678900') // 123.456.789-00
```

### Testando a Aplicação

1. **Desenvolvimento:**
```bash
npm run dev
```

2. **Teste de Build:**
```bash
npm run build
npm start
```

3. **Prisma Studio (GUI do banco):**
```bash
npm run prisma:studio
```

### Deploy

#### Preparação
1. Configure variáveis de ambiente de produção
2. Execute build:
```bash
npm run build
```

#### Vercel (Recomendado)
```bash
npm i -g vercel
vercel
```

#### Docker
Crie `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Boas Práticas

1. **Sempre valide dados** no frontend E backend
2. **Use try/catch** em todas as operações assíncronas
3. **Proteja rotas** com autenticação
4. **Comente código complexo**
5. **Use TypeScript** corretamente (evite `any`)
6. **Teste antes de commitar**
7. **Mantenha componentes pequenos** e reutilizáveis
8. **Use Prisma** para todas as operações de banco
9. **Não commite** arquivos `.env`
10. **Documente** mudanças importantes

### Troubleshooting

#### Erro de conexão com banco
- Verifique se PostgreSQL está rodando
- Confira URL no `.env`
- Execute `npm run prisma:push`

#### Token inválido
- Limpe localStorage: `localStorage.clear()`
- Faça login novamente

#### Erro no build
- Delete `.next` e `node_modules`
- Execute `npm install` novamente
- Execute `npm run build`

### Recursos Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
