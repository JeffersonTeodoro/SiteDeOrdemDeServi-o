import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const clienteId = searchParams.get('clienteId')

    const where: any = {}
    if (status) where.status = status
    if (clienteId) where.clienteId = clienteId

    const ordensServico = await prisma.ordemServico.findMany({
      where,
      include: {
        cliente: true,
        tecnico: true,
        usuario: true,
        itens: {
          include: {
            item: true,
          },
        },
      },
      orderBy: { criadoEm: 'desc' },
    })

    return NextResponse.json(ordensServico)
  } catch (error) {
    console.error('Erro ao buscar ordens de serviço:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar ordens de serviço' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    const {
      clienteId,
      tecnicoId,
      tipoAtendimentoId,
      defeitoConstatadoId,
      descricaoProblema,
      equipamento,
      modelo,
      numeroSerie,
      itens,
    } = data

    // Gerar número da OS
    const ultimaOS = await prisma.ordemServico.findFirst({
      orderBy: { criadoEm: 'desc' },
    })
    const proximoNumero = ultimaOS 
      ? parseInt(ultimaOS.numero.replace('OS', '')) + 1 
      : 1
    const numero = `OS${proximoNumero.toString().padStart(6, '0')}`

    const ordemServico = await prisma.ordemServico.create({
      data: {
        numero,
        clienteId,
        tecnicoId,
        usuarioId: user.userId,
        tipoAtendimentoId,
        defeitoConstatadoId,
        descricaoProblema,
        equipamento,
        modelo,
        numeroSerie,
        itens: {
          create: itens?.map((item: any) => ({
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
        tecnico: true,
        itens: {
          include: {
            item: true,
          },
        },
      },
    })

    return NextResponse.json(ordemServico, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar ordem de serviço:', error)
    return NextResponse.json(
      { error: 'Erro ao criar ordem de serviço' },
      { status: 500 }
    )
  }
}
