import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const movimentacoes = await prisma.movimentacaoEstoque.findMany({
      include: {
        item: true,
        deposito: true,
        usuario: true,
      },
      orderBy: { dataMovimentacao: 'desc' },
    })

    return NextResponse.json(movimentacoes)
  } catch (error) {
    console.error('Erro ao buscar movimentações:', error)
    return NextResponse.json({ error: 'Erro ao buscar movimentações' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    const { itemId, depositoId, tipo, quantidade, motivo } = data

    const movimentacao = await prisma.movimentacaoEstoque.create({
      data: {
        itemId,
        depositoId,
        tipo,
        quantidade,
        motivo,
        usuarioId: user.userId,
      },
      include: {
        item: true,
        deposito: true,
      },
    })

    // Atualizar estoque do item
    const item = await prisma.item.findUnique({ where: { id: itemId } })
    if (item) {
      const novoEstoque = tipo === 'ENTRADA' 
        ? item.estoqueAtual + quantidade 
        : item.estoqueAtual - quantidade

      await prisma.item.update({
        where: { id: itemId },
        data: { estoqueAtual: novoEstoque },
      })
    }

    return NextResponse.json(movimentacao, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar movimentação:', error)
    return NextResponse.json({ error: 'Erro ao criar movimentação' }, { status: 500 })
  }
}
