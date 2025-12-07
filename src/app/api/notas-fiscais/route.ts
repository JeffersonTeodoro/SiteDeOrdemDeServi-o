import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const notasFiscais = await prisma.notaFiscal.findMany({
      include: {
        naturezaOperacao: true,
        transportadora: true,
        usuario: true,
      },
      orderBy: { dataEmissao: 'desc' },
    })

    return NextResponse.json(notasFiscais)
  } catch (error) {
    console.error('Erro ao buscar notas fiscais:', error)
    return NextResponse.json({ error: 'Erro ao buscar notas fiscais' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    
    const notaFiscal = await prisma.notaFiscal.create({
      data: {
        ...data,
        usuarioId: user.userId,
        dataEmissao: new Date(),
      },
      include: {
        naturezaOperacao: true,
        transportadora: true,
      },
    })

    return NextResponse.json(notaFiscal, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar nota fiscal:', error)
    return NextResponse.json({ error: 'Erro ao criar nota fiscal' }, { status: 500 })
  }
}
