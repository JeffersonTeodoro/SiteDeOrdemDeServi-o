# APIs disponíveis no Sistema

## Autenticação

### POST /api/auth/login
Login no sistema
```json
{
  "email": "admin@sistema.com",
  "senha": "admin123"
}
```

### GET /api/auth/me
Retorna dados do usuário logado

---

## Usuários

### GET /api/usuarios
Listar todos os usuários

### POST /api/usuarios
Criar novo usuário
```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "senha123",
  "cpf": "12345678900",
  "telefone": "(11) 98765-4321",
  "tipo": "OPERADOR"
}
```

### GET /api/usuarios/[id]
Buscar usuário por ID

### PUT /api/usuarios/[id]
Atualizar usuário

### DELETE /api/usuarios/[id]
Excluir usuário

---

## Ordens de Serviço

### GET /api/ordens-servico
Listar todas as OS
Query params: `status`, `clienteId`

### POST /api/ordens-servico
Criar nova OS
```json
{
  "clienteId": "uuid",
  "tecnicoId": "uuid",
  "tipoAtendimentoId": "uuid",
  "defeitoConstatadoId": "uuid",
  "descricaoProblema": "Notebook não liga",
  "equipamento": "Notebook",
  "modelo": "Dell Inspiron",
  "numeroSerie": "ABC123",
  "itens": [
    {
      "itemId": "uuid",
      "quantidade": 1,
      "precoUnitario": 100.00,
      "desconto": 0
    }
  ]
}
```

### GET /api/ordens-servico/[id]
Buscar OS por ID

### PUT /api/ordens-servico/[id]
Atualizar OS

### DELETE /api/ordens-servico/[id]
Excluir OS

---

## Clientes

### GET /api/clientes
Listar todos os clientes

### POST /api/clientes
Criar novo cliente
```json
{
  "nome": "Maria Santos",
  "cpfCnpj": "12345678900",
  "telefone": "(11) 98765-4321",
  "email": "maria@email.com",
  "endereco": "Rua A, 123",
  "cidade": "São Paulo",
  "estado": "SP",
  "cep": "01234-567",
  "tipo": "PESSOA_FISICA"
}
```

---

## Vendas

### GET /api/vendas
Listar todas as vendas

### POST /api/vendas
Criar nova venda
```json
{
  "clienteId": "uuid",
  "formaPagamentoId": "uuid",
  "condicaoPagamentoId": "uuid",
  "valorDesconto": 0,
  "itens": [
    {
      "itemId": "uuid",
      "quantidade": 2,
      "precoUnitario": 50.00,
      "desconto": 5.00
    }
  ]
}
```

---

## Itens/Produtos

### GET /api/itens
Listar todos os itens

### POST /api/itens
Criar novo item
```json
{
  "codigo": "PROD001",
  "descricao": "Teclado USB",
  "familiaId": "uuid",
  "preco": 89.90,
  "precoCompra": 50.00,
  "estoqueMinimo": 5,
  "estoqueAtual": 10,
  "unidade": "UN"
}
```

---

## Financeiro

### GET /api/lancamentos
Listar todos os lançamentos

### POST /api/lancamentos
Criar novo lançamento
```json
{
  "tipo": "RECEITA",
  "descricao": "Venda de produtos",
  "valor": 1500.00,
  "dataVencimento": "2024-01-15",
  "dataPagamento": "2024-01-15",
  "status": "PAGO",
  "formaPagamentoId": "uuid",
  "condicaoPagamentoId": "uuid"
}
```

---

## Estoque

### GET /api/estoque/movimentacoes
Listar movimentações

### POST /api/estoque/movimentacoes
Criar movimentação
```json
{
  "itemId": "uuid",
  "depositoId": "uuid",
  "tipo": "ENTRADA",
  "quantidade": 10,
  "motivo": "Compra de mercadorias"
}
```

---

## Notas Fiscais

### GET /api/notas-fiscais
Listar todas as notas

### POST /api/notas-fiscais
Criar nova nota fiscal
```json
{
  "numero": "123",
  "serie": "1",
  "modelo": "55",
  "naturezaOperacaoId": "uuid",
  "transportadoraId": "uuid",
  "valorTotal": 1000.00,
  "valorTotalProdutos": 1000.00,
  "valorFrete": 0
}
```

---

## Autenticação

Todas as rotas exceto `/api/auth/login` requerem autenticação via header:

```
Authorization: Bearer {seu-token-jwt}
```

O token é retornado no login e deve ser armazenado no localStorage ou cookie.
