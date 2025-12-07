import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const tecnicos = await prisma.tecnico.findMany({
      where: { ativo: true },
      orderBy: { nome: 'asc' },
    })

    return NextResponse.json(tecnicos)
  } catch (error) {
    console.error('Erro ao buscar técnicos:', error)
    return NextResponse.json({ error: 'Erro ao buscar técnicos' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    const tecnico = await prisma.tecnico.create({ data })

    return NextResponse.json(tecnico, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar técnico:', error)
    return NextResponse.json({ error: 'Erro ao criar técnico' }, { status: 500 })
  }
}
