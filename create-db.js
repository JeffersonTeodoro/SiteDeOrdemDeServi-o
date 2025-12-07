// Script para criar o banco de dados
const { Client } = require('pg')

async function createDatabase() {
  // Conectar ao banco padrão 'postgres'
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: '92178456',
    database: 'postgres'
  })

  try {
    await client.connect()
    console.log('✅ Conectado ao PostgreSQL')

    // Verificar se o banco já existe
    const result = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = 'ordem_servico'"
    )

    if (result.rows.length === 0) {
      // Criar o banco
      await client.query('CREATE DATABASE ordem_servico')
      console.log('✅ Banco de dados "ordem_servico" criado com sucesso!')
    } else {
      console.log('ℹ️  Banco de dados "ordem_servico" já existe')
    }

    await client.end()
    return true
  } catch (error) {
    console.error('❌ Erro ao criar banco de dados:', error.message)
    
    if (error.message.includes('password authentication failed')) {
      console.log('\n💡 Dica: A senha do PostgreSQL pode estar incorreta.')
      console.log('   Edite o arquivo .env e ajuste a senha em DATABASE_URL')
    } else if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Dica: O PostgreSQL não está rodando.')
      console.log('   Inicie o serviço PostgreSQL e tente novamente.')
    }
    
    await client.end()
    return false
  }
}

createDatabase().then(success => {
  if (!success) {
    process.exit(1)
  }
})
