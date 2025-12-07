import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const tiposAtendimento = await prisma.tipoAtendimento.findMany({
      where: { ativo: true },
      orderBy: { descricao: 'asc' },
    })

    return NextResponse.json(tiposAtendimento)
  } catch (error) {
    console.error('Erro ao buscar tipos de atendimento:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar tipos de atendimento' },
      { status: 500 }
    )
  }
}
