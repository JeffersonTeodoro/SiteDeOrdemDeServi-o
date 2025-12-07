import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Criar usuário admin
  const senhaHash = await bcrypt.hash('admin123', 10)
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@sistema.com' },
    update: {},
    create: {
      nome: 'Administrador',
      email: 'admin@sistema.com',
      senha: senhaHash,
      tipo: 'ADMIN',
      ativo: true,
    },
  })
  console.log('✅ Usuário admin criado:', admin.email)

  // Criar empresa
  const empresa = await prisma.empresa.upsert({
    where: { cnpj: '00000000000000' },
    update: {},
    create: {
      razaoSocial: 'Empresa Exemplo LTDA',
      nomeFantasia: 'Empresa Exemplo',
      cnpj: '00000000000000',
      telefone: '(11) 1234-5678',
      email: 'contato@empresa.com',
      endereco: 'Rua Exemplo, 123',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01234-567',
    },
  })
  console.log('✅ Empresa criada:', empresa.nomeFantasia)

  // Criar depósito padrão
  const deposito = await prisma.deposito.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      nome: 'Depósito Principal',
      descricao: 'Depósito principal da empresa',
      ativo: true,
    },
  })
  console.log('✅ Depósito criado:', deposito.nome)

  // Criar formas de pagamento
  const formasPagamento = [
    { descricao: 'Dinheiro', tipo: 'DINHEIRO' },
    { descricao: 'Cartão de Crédito', tipo: 'CARTAO_CREDITO' },
    { descricao: 'Cartão de Débito', tipo: 'CARTAO_DEBITO' },
    { descricao: 'PIX', tipo: 'PIX' },
    { descricao: 'Boleto', tipo: 'BOLETO' },
  ]

  await prisma.formaPagamento.createMany({
    data: formasPagamento as any,
    skipDuplicates: true,
  })
  console.log('✅ Formas de pagamento criadas')

  // Criar condições de pagamento
  const condicoesPagamento = [
    { descricao: 'À Vista', parcelas: 1, diasPrimeiraParcela: 0, diasEntreParcelas: 0 },
    { descricao: '2x sem juros', parcelas: 2, diasPrimeiraParcela: 30, diasEntreParcelas: 30 },
    { descricao: '3x sem juros', parcelas: 3, diasPrimeiraParcela: 30, diasEntreParcelas: 30 },
  ]

  await prisma.condicaoPagamento.createMany({
    data: condicoesPagamento,
    skipDuplicates: true,
  })
  console.log('✅ Condições de pagamento criadas')

  // Criar tipos de atendimento - LIMPAR E RECRIAR
  await prisma.tipoAtendimento.deleteMany({})
  
  const tiposAtendimento = [
    { descricao: 'ATENDIMENTO EXTERNO' },
    { descricao: 'Fora de Garantia' },
    { descricao: 'GARANTIA DA FÁBRICA' },
    { descricao: 'GARANTIA DA LOJA' },
    { descricao: 'GARANTIA ESTENDIDA' },
  ]

  await prisma.tipoAtendimento.createMany({
    data: tiposAtendimento,
  })
  console.log('✅ Tipos de atendimento criados')

  // Criar status de venda
  const statusVenda = [
    { descricao: 'Pendente', cor: '#FFA500' },
    { descricao: 'Aprovado', cor: '#00FF00' },
    { descricao: 'Cancelado', cor: '#FF0000' },
    { descricao: 'Entregue', cor: '#0000FF' },
  ]

  await prisma.statusVenda.createMany({
    data: statusVenda,
    skipDuplicates: true,
  })
  console.log('✅ Status de venda criados')

  // Criar substatus OS
  const substatusOS = [
    { descricao: 'Aguardando Análise', statusPrincipal: 'ABERTA', cor: '#FFA500' },
    { descricao: 'Em Análise Técnica', statusPrincipal: 'EM_ANALISE', cor: '#0000FF' },
    { descricao: 'Aguardando Aprovação', statusPrincipal: 'EM_ANALISE', cor: '#FFA500' },
    { descricao: 'Em Reparo', statusPrincipal: 'EM_CONSERTO', cor: '#0000FF' },
    { descricao: 'Aguardando Peças', statusPrincipal: 'AGUARDANDO_PECAS', cor: '#FFA500' },
  ]

  await prisma.substatusOS.createMany({
    data: substatusOS as any,
    skipDuplicates: true,
  })
  console.log('✅ Substatus OS criados')

  // Criar clientes de teste
  const cliente1 = await prisma.cliente.upsert({
    where: { cpfCnpj: '12345678900' },
    update: {},
    create: {
      nome: 'João Silva',
      cpfCnpj: '12345678900',
      telefone: '(11) 98765-4321',
      email: 'joao@email.com',
      cep: '01234-567',
      endereco: 'Rua Exemplo, 100',
      cidade: 'São Paulo',
      estado: 'SP',
      tipo: 'PESSOA_FISICA',
      ativo: true,
    },
  })

  const cliente2 = await prisma.cliente.upsert({
    where: { cpfCnpj: '98765432100' },
    update: {},
    create: {
      nome: 'Maria Santos',
      cpfCnpj: '98765432100',
      telefone: '(11) 91234-5678',
      email: 'maria@email.com',
      cep: '04567-890',
      endereco: 'Av. Principal, 200',
      cidade: 'São Paulo',
      estado: 'SP',
      tipo: 'PESSOA_FISICA',
      ativo: true,
    },
  })
  console.log('✅ Clientes de teste criados')

  // Criar técnicos de teste
  const tecnico1 = await prisma.tecnico.upsert({
    where: { cpf: '11122233344' },
    update: {},
    create: {
      nome: 'Carlos Técnico',
      cpf: '11122233344',
      telefone: '(11) 99999-8888',
      email: 'carlos@empresa.com',
      especialidade: 'Informática',
      ativo: true,
    },
  })

  const tecnico2 = await prisma.tecnico.upsert({
    where: { cpf: '55566677788' },
    update: {},
    create: {
      nome: 'Ana Técnica',
      cpf: '55566677788',
      telefone: '(11) 88888-7777',
      email: 'ana@empresa.com',
      especialidade: 'Eletrônica',
      ativo: true,
    },
  })
  console.log('✅ Técnicos de teste criados')

  console.log('🎉 Seed concluído com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
