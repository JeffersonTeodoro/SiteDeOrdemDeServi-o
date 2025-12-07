import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const lancamentos = await prisma.lancamento.findMany({
      include: {
        formaPagamento: true,
        condicaoPagamento: true,
        usuario: true,
      },
      orderBy: { dataVencimento: 'desc' },
    })

    return NextResponse.json(lancamentos)
  } catch (error) {
    console.error('Erro ao buscar lançamentos:', error)
    return NextResponse.json({ error: 'Erro ao buscar lançamentos' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    const lancamento = await prisma.lancamento.create({
      data: {
        ...data,
        usuarioId: user.userId,
        dataVencimento: new Date(data.dataVencimento),
        dataPagamento: data.dataPagamento ? new Date(data.dataPagamento) : null,
      },
      include: {
        formaPagamento: true,
        condicaoPagamento: true,
      },
    })

    return NextResponse.json(lancamento, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar lançamento:', error)
    return NextResponse.json({ error: 'Erro ao criar lançamento' }, { status: 500 })
  }
}
