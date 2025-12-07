// Script para testar login
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function testLogin() {
  try {
    console.log('🔍 Buscando usuário admin@sistema.com...')
    
    const usuario = await prisma.usuario.findUnique({
      where: { email: 'admin@sistema.com' }
    })

    if (!usuario) {
      console.log('❌ Usuário não encontrado!')
      return
    }

    console.log('✅ Usuário encontrado:', {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo,
      ativo: usuario.ativo
    })

    console.log('\n🔑 Testando senha "admin123"...')
    const senhaValida = await bcrypt.compare('admin123', usuario.senha)
    
    if (senhaValida) {
      console.log('✅ Senha correta!')
    } else {
      console.log('❌ Senha incorreta!')
    }

    await prisma.$disconnect()
  } catch (error) {
    console.error('❌ Erro:', error)
    await prisma.$disconnect()
  }
}

testLogin()
