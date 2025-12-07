# 📊 Estrutura do Banco de Dados

## Visão Geral

O sistema utiliza **PostgreSQL** com **Prisma ORM** e possui **30+ tabelas** organizadas por módulos.

## 🔐 Módulo de Autenticação

### usuarios
Armazena todos os usuários do sistema.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| nome | String | Nome completo |
| email | String | Email (único) |
| senha | String | Senha hasheada (bcrypt) |
| ativo | Boolean | Status do usuário |
| cpf | String | CPF (único, opcional) |
| telefone | String | Telefone |
| tipo | Enum | ADMIN, GERENTE, OPERADOR, TECNICO, VENDEDOR |
| criadoEm | DateTime | Data de criação |
| atualizadoEm | DateTime | Última atualização |

**Índices:** email, cpf

## 📘 Módulo de Cadastros

### clientes
Informações dos clientes.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| nome | String | Nome/Razão Social |
| cpfCnpj | String | CPF ou CNPJ (único) |
| telefone | String | Telefone |
| email | String | Email |
| endereco | String | Endereço completo |
| cidade | String | Cidade |
| estado | String | UF (2 caracteres) |
| cep | String | CEP |
| tipo | Enum | PESSOA_FISICA, PESSOA_JURIDICA |
| revendaId | UUID | FK para revendas |
| ativo | Boolean | Status |

**Relacionamentos:**
- N:1 com revendas
- 1:N com ordensServico
- 1:N com vendas

### tecnicos
Profissionais que realizam serviços.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| nome | String | Nome completo |
| cpf | String | CPF (único) |
| telefone | String | Telefone |
| email | String | Email |
| especialidade | String | Área de atuação |
| ativo | Boolean | Status |

**Relacionamentos:**
- 1:N com ordensServico

### itens
Produtos/peças do estoque.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| codigo | String | Código do produto (único) |
| descricao | String | Descrição |
| familiaId | UUID | FK para familias |
| preco | Decimal | Preço de venda |
| precoCompra | Decimal | Preço de compra |
| estoqueMinimo | Int | Estoque mínimo |
| estoqueAtual | Int | Estoque atual |
| unidade | String | UN, KG, M, etc |
| ativo | Boolean | Status |

**Relacionamentos:**
- N:1 com familias
- 1:N com ordensServicoItens
- 1:N com vendaItens
- 1:N com movimentacoesEstoque

## 🛠️ Módulo de Ordem de Serviço

### ordens_servico
Ordens de serviço principais.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| numero | String | Número da OS (único) |
| clienteId | UUID | FK para clientes |
| tecnicoId | UUID | FK para tecnicos |
| usuarioId | UUID | FK para usuarios |
| status | Enum | ABERTA, EM_ANALISE, EM_CONSERTO, etc |
| descricaoProblema | String | Problema relatado |
| descricaoSolucao | String | Solução aplicada |
| equipamento | String | Tipo de equipamento |
| modelo | String | Modelo |
| numeroSerie | String | Número de série |
| dataAbertura | DateTime | Data de abertura |
| dataPrevisao | DateTime | Previsão de conclusão |
| dataConclusao | DateTime | Data de conclusão |
| valorTotal | Decimal | Valor total |
| valorMaoObra | Decimal | Valor da mão de obra |
| garantia | Boolean | Em garantia |

**Status possíveis:**
- ABERTA
- EM_ANALISE
- EM_CONSERTO
- AGUARDANDO_PECAS
- EM_SEPARACAO
- CONCLUIDA
- CANCELADA
- ENTREGUE

**Relacionamentos:**
- N:1 com clientes
- N:1 com tecnicos
- N:1 com usuarios
- 1:N com ordensServicoItens

### ordens_servico_itens
Itens/peças usados em cada OS.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| ordemServicoId | UUID | FK para ordens_servico |
| itemId | UUID | FK para itens |
| quantidade | Int | Quantidade |
| precoUnitario | Decimal | Preço unitário |
| desconto | Decimal | Desconto aplicado |
| total | Decimal | Total do item |

## 🛒 Módulo de Vendas

### vendas
Vendas realizadas.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| numero | String | Número da venda (único) |
| clienteId | UUID | FK para clientes |
| usuarioId | UUID | FK para usuarios |
| tipoVendaId | UUID | FK para tipos_venda |
| statusVendaId | UUID | FK para status_venda |
| formaPagamentoId | UUID | FK para formas_pagamento |
| condicaoPagamentoId | UUID | FK para condicoes_pagamento |
| dataVenda | DateTime | Data da venda |
| valorTotal | Decimal | Valor total |
| valorDesconto | Decimal | Desconto |
| valorFinal | Decimal | Valor final |
| statusSeparacao | Enum | PENDENTE, EM_SEPARACAO, SEPARADO, ENTREGUE |

**Relacionamentos:**
- N:1 com clientes
- N:1 com usuarios
- 1:N com vendaItens

### vendas_itens
Itens de cada venda.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| vendaId | UUID | FK para vendas |
| itemId | UUID | FK para itens |
| quantidade | Int | Quantidade |
| precoUnitario | Decimal | Preço unitário |
| desconto | Decimal | Desconto |
| total | Decimal | Total |

## 💰 Módulo Financeiro

### lancamentos
Lançamentos financeiros (receitas e despesas).

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| tipo | Enum | RECEITA, DESPESA |
| descricao | String | Descrição |
| valor | Decimal | Valor |
| dataVencimento | DateTime | Data de vencimento |
| dataPagamento | DateTime | Data de pagamento |
| status | Enum | PENDENTE, PAGO, CANCELADO, VENCIDO |
| formaPagamentoId | UUID | FK para formas_pagamento |
| condicaoPagamentoId | UUID | FK para condicoes_pagamento |
| usuarioId | UUID | FK para usuarios |

### formas_pagamento
Formas de pagamento disponíveis.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| descricao | String | Descrição |
| tipo | Enum | DINHEIRO, CARTAO_CREDITO, PIX, etc |
| ativo | Boolean | Status |

**Tipos:**
- DINHEIRO
- CARTAO_CREDITO
- CARTAO_DEBITO
- PIX
- BOLETO
- TRANSFERENCIA
- CHEQUE

### condicoes_pagamento
Condições de pagamento (parcelamento).

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| descricao | String | Descrição |
| parcelas | Int | Número de parcelas |
| diasPrimeiraParcela | Int | Dias até primeira parcela |
| diasEntreParcelas | Int | Dias entre parcelas |
| ativo | Boolean | Status |

## 📦 Módulo de Estoque

### movimentacoes_estoque
Movimentações de estoque.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| itemId | UUID | FK para itens |
| depositoId | UUID | FK para depositos |
| tipo | Enum | ENTRADA, SAIDA, AJUSTE, TRANSFERENCIA, DEVOLUCAO |
| quantidade | Int | Quantidade |
| motivo | String | Motivo da movimentação |
| usuarioId | UUID | FK para usuarios |
| dataMovimentacao | DateTime | Data |

### depositos
Depósitos/locais de armazenamento.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| nome | String | Nome do depósito |
| descricao | String | Descrição |
| endereco | String | Endereço |
| ativo | Boolean | Status |

### transferencias_estoque
Transferências entre depósitos.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| depositoOrigemId | UUID | FK para depositos (origem) |
| depositoDestinoId | UUID | FK para depositos (destino) |
| itemId | UUID | FK para itens |
| quantidade | Int | Quantidade |
| motivo | String | Motivo |
| status | Enum | PENDENTE, EM_TRANSITO, CONCLUIDA, CANCELADA |
| dataTransferencia | DateTime | Data |

## 📑 Módulo de Nota Fiscal

### notas_fiscais
Notas fiscais emitidas.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| numero | String | Número da NF (único) |
| serie | String | Série |
| modelo | String | Modelo (55 para NF-e) |
| chaveAcesso | String | Chave de acesso (único) |
| naturezaOperacaoId | UUID | FK para naturezas_operacao |
| transportadoraId | UUID | FK para transportadoras |
| usuarioId | UUID | FK para usuarios |
| dataEmissao | DateTime | Data de emissão |
| valorTotal | Decimal | Valor total |
| valorFrete | Decimal | Valor do frete |
| status | Enum | PENDENTE, AUTORIZADA, CANCELADA, INUTILIZADA |
| xmlNota | Text | XML da nota |

### naturezas_operacao
Naturezas de operação (CFOP).

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| codigo | String | Código (único) |
| descricao | String | Descrição |
| cfop | String | CFOP |
| tipo | Enum | ENTRADA, SAIDA |
| ativo | Boolean | Status |

## ⚙️ Módulo de Configurações

### empresas
Dados da empresa.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| razaoSocial | String | Razão social |
| nomeFantasia | String | Nome fantasia |
| cnpj | String | CNPJ (único) |
| inscricaoEstadual | String | IE |
| telefone | String | Telefone |
| email | String | Email |
| endereco | String | Endereço completo |
| logo | String | URL da logo |

### configuracoes_nf
Configurações de nota fiscal.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| ambiente | Enum | PRODUCAO, HOMOLOGACAO |
| serieNF | String | Série padrão |
| proximoNumero | Int | Próximo número |
| certificadoDigital | Text | Certificado |
| senhaCertificado | String | Senha |

## 🔔 Módulo de Notificações

### notificacoes
Notificações do sistema.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| usuarioId | UUID | FK para usuarios |
| titulo | String | Título |
| mensagem | String | Mensagem |
| tipo | Enum | INFO, ALERTA, ERRO, SUCESSO |
| lida | Boolean | Foi lida |
| link | String | Link relacionado |
| criadoEm | DateTime | Data de criação |

## 🔑 Índices Importantes

Para melhor performance, os seguintes índices são recomendados:

```sql
-- Usuários
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_cpf ON usuarios(cpf);

-- Clientes
CREATE INDEX idx_clientes_cpfcnpj ON clientes(cpfCnpj);
CREATE INDEX idx_clientes_nome ON clientes(nome);

-- OS
CREATE INDEX idx_os_numero ON ordens_servico(numero);
CREATE INDEX idx_os_status ON ordens_servico(status);
CREATE INDEX idx_os_cliente ON ordens_servico(clienteId);
CREATE INDEX idx_os_data ON ordens_servico(dataAbertura);

-- Vendas
CREATE INDEX idx_vendas_numero ON vendas(numero);
CREATE INDEX idx_vendas_data ON vendas(dataVenda);

-- Itens
CREATE INDEX idx_itens_codigo ON itens(codigo);
CREATE INDEX idx_itens_descricao ON itens(descricao);
```

## 📈 Diagrama ER Simplificado

```
┌─────────────┐
│  usuarios   │
└──────┬──────┘
       │
       ├─────────┐
       │         │
┌──────▼──────┐  │  ┌──────────────┐
│    vendas   │  └──┤ ordens_servico│
└──────┬──────┘     └──────┬────────┘
       │                   │
       │            ┌──────▼──────┐
       │            │   clientes  │
       │            └─────────────┘
       │
┌──────▼──────┐
│  vendaItens │
└──────┬──────┘
       │
┌──────▼──────┐
│    itens    │
└──────┬──────┘
       │
┌──────▼──────────────┐
│ movimentacoesEstoque│
└─────────────────────┘
```

## 🔐 Segurança

- **Senhas:** Hasheadas com bcrypt (10 rounds)
- **Soft Delete:** Usar campo `ativo` ao invés de deletar
- **Audit Trail:** Campos `criadoEm` e `atualizadoEm` em todas as tabelas
- **UUIDs:** Usados para evitar enumeração
- **Constraints:** Unique, Foreign Keys, Check constraints

## 🎯 Boas Práticas

1. **Sempre use transactions** para operações que modificam múltiplas tabelas
2. **Indexe campos** usados em WHERE, JOIN e ORDER BY
3. **Use select** para trazer apenas campos necessários
4. **Implemente paginação** em listas grandes
5. **Monitore queries lentas** com `prisma.$queryRaw`
