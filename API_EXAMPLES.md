# Exemplos de Uso da API

Este documento contém exemplos práticos de como usar as APIs do sistema.

## 🔐 Autenticação

### Login
```javascript
// JavaScript/TypeScript
const response = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@sistema.com',
    senha: 'admin123'
  })
});

const data = await response.json();
const token = data.token;
// Salvar token
localStorage.setItem('token', token);
```

```bash
# cURL
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sistema.com","senha":"admin123"}'
```

### Verificar Usuário Logado
```javascript
const response = await fetch('http://localhost:3000/api/auth/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

const user = await response.json();
console.log(user);
```

## 👥 Usuários

### Criar Usuário
```javascript
const response = await fetch('http://localhost:3000/api/usuarios', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    nome: 'João Silva',
    email: 'joao@email.com',
    senha: 'senha123',
    cpf: '12345678900',
    telefone: '(11) 98765-4321',
    tipo: 'OPERADOR'
  })
});

const usuario = await response.json();
```

### Listar Usuários
```javascript
const response = await fetch('http://localhost:3000/api/usuarios', {
  headers: { 'Authorization': `Bearer ${token}` }
});

const usuarios = await response.json();
```

## 🛠️ Ordens de Serviço

### Criar Nova OS
```javascript
const response = await fetch('http://localhost:3000/api/ordens-servico', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    clienteId: 'uuid-do-cliente',
    tecnicoId: 'uuid-do-tecnico',
    equipamento: 'Notebook Dell',
    modelo: 'Inspiron 15',
    numeroSerie: 'ABC123456',
    descricaoProblema: 'Notebook não liga, possível problema na fonte',
    itens: [
      {
        itemId: 'uuid-do-item',
        quantidade: 1,
        precoUnitario: 150.00,
        desconto: 0
      }
    ]
  })
});

const os = await response.json();
console.log('OS criada:', os.numero);
```

### Listar OS por Status
```javascript
const status = 'ABERTA';
const response = await fetch(
  `http://localhost:3000/api/ordens-servico?status=${status}`,
  {
    headers: { 'Authorization': `Bearer ${token}` }
  }
);

const ordensServico = await response.json();
```

### Atualizar OS
```javascript
const osId = 'uuid-da-os';
const response = await fetch(`http://localhost:3000/api/ordens-servico/${osId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    status: 'EM_CONSERTO',
    descricaoSolucao: 'Substituída a fonte de alimentação',
    valorMaoObra: 80.00
  })
});

const osAtualizada = await response.json();
```

## 👤 Clientes

### Criar Cliente
```javascript
const response = await fetch('http://localhost:3000/api/clientes', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    nome: 'Maria Santos',
    cpfCnpj: '12345678900',
    telefone: '(11) 98765-4321',
    email: 'maria@email.com',
    endereco: 'Rua das Flores, 123',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01234-567',
    tipo: 'PESSOA_FISICA'
  })
});

const cliente = await response.json();
```

## 🛒 Vendas

### Criar Venda
```javascript
const response = await fetch('http://localhost:3000/api/vendas', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    clienteId: 'uuid-do-cliente',
    formaPagamentoId: 'uuid-forma-pagamento',
    condicaoPagamentoId: 'uuid-condicao-pagamento',
    valorDesconto: 10.00,
    itens: [
      {
        itemId: 'uuid-do-item',
        quantidade: 2,
        precoUnitario: 50.00,
        desconto: 5.00
      }
    ]
  })
});

const venda = await response.json();
console.log('Venda criada:', venda.numero);
```

## 📦 Estoque

### Criar Movimentação de Estoque
```javascript
const response = await fetch('http://localhost:3000/api/estoque/movimentacoes', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    itemId: 'uuid-do-item',
    depositoId: 'uuid-do-deposito',
    tipo: 'ENTRADA',
    quantidade: 10,
    motivo: 'Compra de mercadorias'
  })
});

const movimentacao = await response.json();
```

## 💰 Financeiro

### Criar Lançamento
```javascript
const response = await fetch('http://localhost:3000/api/lancamentos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    tipo: 'RECEITA',
    descricao: 'Venda de produtos',
    valor: 1500.00,
    dataVencimento: '2024-01-15',
    dataPagamento: '2024-01-15',
    status: 'PAGO',
    formaPagamentoId: 'uuid-forma-pagamento',
    condicaoPagamentoId: 'uuid-condicao-pagamento'
  })
});

const lancamento = await response.json();
```

## 📊 Relatórios

### Gerar Relatório de OS Pendentes
```javascript
const response = await fetch('http://localhost:3000/api/relatorios', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    tipo: 'os-pendentes',
    dataInicio: '2024-01-01',
    dataFim: '2024-12-31'
  })
});

const relatorio = await response.json();
```

### Gerar Relatório de Desempenho de Técnicos
```javascript
const response = await fetch('http://localhost:3000/api/relatorios', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    tipo: 'desempenho-tecnicos',
    dataInicio: '2024-01-01',
    dataFim: '2024-12-31'
  })
});

const relatorio = await response.json();
```

## 🔔 Notificações

### Listar Notificações
```javascript
const response = await fetch('http://localhost:3000/api/notificacoes', {
  headers: { 'Authorization': `Bearer ${token}` }
});

const notificacoes = await response.json();
```

### Marcar Notificação como Lida
```javascript
const response = await fetch('http://localhost:3000/api/notificacoes', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    id: 'uuid-da-notificacao',
    lida: true
  })
});

const notificacao = await response.json();
```

## ⚙️ Configurações

### Buscar Configurações da Empresa
```javascript
const response = await fetch('http://localhost:3000/api/configuracoes/empresa', {
  headers: { 'Authorization': `Bearer ${token}` }
});

const empresa = await response.json();
```

### Atualizar Configurações da Empresa
```javascript
const response = await fetch('http://localhost:3000/api/configuracoes/empresa', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    razaoSocial: 'Empresa Exemplo LTDA',
    nomeFantasia: 'Empresa Exemplo',
    cnpj: '12345678000100',
    telefone: '(11) 1234-5678',
    email: 'contato@empresa.com',
    endereco: 'Rua Exemplo, 123',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01234-567'
  })
});

const empresa = await response.json();
```

## 🔧 Tratamento de Erros

### Exemplo Completo com Tratamento de Erros
```javascript
async function criarOS(dados) {
  try {
    const token = localStorage.getItem('token');
    
    if (!token) {
      throw new Error('Usuário não autenticado');
    }

    const response = await fetch('http://localhost:3000/api/ordens-servico', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(dados)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erro ao criar OS');
    }

    const os = await response.json();
    console.log('OS criada com sucesso:', os.numero);
    return os;

  } catch (error) {
    console.error('Erro:', error.message);
    alert('Erro ao criar ordem de serviço: ' + error.message);
    throw error;
  }
}
```

## 📝 Axios (Alternativa ao Fetch)

### Configuração do Axios
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

// Interceptor para adicionar token automaticamente
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Usar
const response = await api.get('/ordens-servico');
const ordensServico = response.data;
```

## 🔄 React Query (Recomendado)

### Exemplo com React Query
```javascript
import { useQuery, useMutation } from '@tanstack/react-query';

// Hook para listar OS
function useOrdensServico() {
  return useQuery({
    queryKey: ['ordens-servico'],
    queryFn: async () => {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3000/api/ordens-servico', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.json();
    }
  });
}

// Hook para criar OS
function useCriarOS() {
  return useMutation({
    mutationFn: async (dados) => {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3000/api/ordens-servico', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(dados)
      });
      return response.json();
    }
  });
}

// Usar no componente
function MeuComponente() {
  const { data: ordensServico, isLoading } = useOrdensServico();
  const criarOS = useCriarOS();

  if (isLoading) return <div>Carregando...</div>;

  return (
    <div>
      {ordensServico.map(os => (
        <div key={os.id}>{os.numero}</div>
      ))}
    </div>
  );
}
```
