import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const vendas = await prisma.venda.findMany({
      include: {
        cliente: true,
        usuario: true,
        itens: { include: { item: true } },
      },
      orderBy: { criadoEm: 'desc' },
    })

    return NextResponse.json(vendas)
  } catch (error) {
    console.error('Erro ao buscar vendas:', error)
    return NextResponse.json({ error: 'Erro ao buscar vendas' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    const { clienteId, itens, valorDesconto, formaPagamentoId, condicaoPagamentoId } = data

    // Gerar número da venda
    const ultimaVenda = await prisma.venda.findFirst({
      orderBy: { criadoEm: 'desc' },
    })
    const proximoNumero = ultimaVenda 
      ? parseInt(ultimaVenda.numero.replace('VD', '')) + 1 
      : 1
    const numero = `VD${proximoNumero.toString().padStart(6, '0')}`

    const valorTotal = itens.reduce((sum: number, item: any) => 
      sum + (item.quantidade * item.precoUnitario), 0
    )
    const valorFinal = valorTotal - (valorDesconto || 0)

    const venda = await prisma.venda.create({
      data: {
        numero,
        clienteId,
        usuarioId: user.userId,
        formaPagamentoId,
        condicaoPagamentoId,
        valorTotal,
        valorDesconto: valorDesconto || 0,
        valorFinal,
        itens: {
          create: itens.map((item: any) => ({
            itemId: item.itemId,
            quantidade: item.quantidade,
            precoUnitario: item.precoUnitario,
            desconto: item.desconto || 0,
            total: item.quantidade * item.precoUnitario - (item.desconto || 0),
          })),
        },
      },
      include: {
        cliente: true,
        itens: { include: { item: true } },
      },
    })

    return NextResponse.json(venda, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar venda:', error)
    return NextResponse.json({ error: 'Erro ao criar venda' }, { status: 500 })
  }
}
