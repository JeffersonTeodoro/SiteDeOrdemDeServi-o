# Checklist de Deploy

## Pré-Deploy

### 1. Verificações de Código
- [ ] Todos os arquivos commitados
- [ ] Sem erros de TypeScript (`npm run build`)
- [ ] Sem erros de lint (`npm run lint`)
- [ ] Variáveis de ambiente configuradas

### 2. Banco de Dados
- [ ] Backup do banco de dados criado
- [ ] Migrations testadas
- [ ] Seeds executados (se necessário)
- [ ] Conexão de produção testada

### 3. Segurança
- [ ] JWT_SECRET forte configurado
- [ ] Senhas padrão alteradas
- [ ] HTTPS configurado
- [ ] CORS configurado corretamente
- [ ] Rate limiting implementado (se necessário)

### 4. Performance
- [ ] Build otimizado (`npm run build`)
- [ ] Imagens otimizadas
- [ ] Cache configurado
- [ ] CDN configurado (se aplicável)

## Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy para produção
vercel --prod
```

### Variáveis de Ambiente no Vercel
- `DATABASE_URL`: URL do banco PostgreSQL
- `JWT_SECRET`: Chave secreta forte
- `NEXT_PUBLIC_API_URL`: URL da aplicação

### Docker

```bash
# Build
docker build -t sistema-os .

# Run
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e JWT_SECRET="..." \
  sistema-os
```

### VPS/Servidor Próprio

```bash
# No servidor
git clone [seu-repositorio]
cd sistema-ordem-servico
npm install
npm run build

# Usar PM2 para manter rodando
npm i -g pm2
pm2 start npm --name "sistema-os" -- start
pm2 save
pm2 startup
```

## Pós-Deploy

### 1. Testes
- [ ] Login funcionando
- [ ] Criação de OS funcionando
- [ ] Vendas funcionando
- [ ] Relatórios carregando
- [ ] Todas as páginas acessíveis

### 2. Monitoramento
- [ ] Logs configurados
- [ ] Alertas configurados
- [ ] Backup automático configurado
- [ ] SSL/TLS válido

### 3. Documentação
- [ ] URLs de produção documentadas
- [ ] Credenciais salvas com segurança
- [ ] Time treinado
- [ ] Documentação atualizada

## Rollback

Em caso de problemas:

### Vercel
```bash
vercel rollback
```

### Docker
```bash
docker stop sistema-os
docker run [imagem-anterior]
```

### PM2
```bash
pm2 stop sistema-os
# Restaurar versão anterior
git checkout [commit-anterior]
npm install
npm run build
pm2 restart sistema-os
```

## Manutenção

### Backup Regular
```bash
# PostgreSQL
pg_dump -U usuario -d ordem_servico > backup.sql

# Restaurar
psql -U usuario -d ordem_servico < backup.sql
```

### Atualização
```bash
git pull
npm install
npm run build
pm2 restart sistema-os
```

### Monitoramento de Logs
```bash
# Vercel
vercel logs

# PM2
pm2 logs sistema-os

# Docker
docker logs sistema-os
```

## Contatos de Emergência

- **Desenvolvedor:** [seu-email]
- **DevOps:** [email-devops]
- **Suporte BD:** [email-suporte-bd]

## Recursos

- [Next.js Deploy](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Prisma Deploy](https://www.prisma.io/docs/guides/deployment)
- [PM2 Docs](https://pm2.keymetrics.io/docs)
