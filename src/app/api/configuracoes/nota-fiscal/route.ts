import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user || user.tipo !== 'ADMIN') {
      return NextResponse.json({ error: 'Acesso negado' }, { status: 403 })
    }

    const config = await prisma.configuracaoNF.findFirst()
    return NextResponse.json(config)
  } catch (error) {
    console.error('Erro ao buscar configuração NF:', error)
    return NextResponse.json({ error: 'Erro ao buscar configuração NF' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user || user.tipo !== 'ADMIN') {
      return NextResponse.json({ error: 'Acesso negado' }, { status: 403 })
    }

    const data = await req.json()
    const configExistente = await prisma.configuracaoNF.findFirst()

    let config
    if (configExistente) {
      config = await prisma.configuracaoNF.update({
        where: { id: configExistente.id },
        data,
      })
    } else {
      config = await prisma.configuracaoNF.create({ data })
    }

    return NextResponse.json(config)
  } catch (error) {
    console.error('Erro ao atualizar configuração NF:', error)
    return NextResponse.json({ error: 'Erro ao atualizar configuração NF' }, { status: 500 })
  }
}
