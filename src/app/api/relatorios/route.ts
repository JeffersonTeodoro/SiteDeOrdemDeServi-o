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
    const tipo = searchParams.get('tipo')
    const status = searchParams.get('status')

    const where: any = {}
    if (tipo) where.tipo = tipo
    if (status) where.status = status

    const relatorios = {
      osPendentes: await prisma.ordemServico.count({
        where: { status: { in: ['ABERTA', 'EM_ANALISE', 'EM_CONSERTO'] } },
      }),
      osComPecas: await prisma.ordemServico.count({
        where: { 
          status: 'AGUARDANDO_PECAS',
        },
      }),
      vendasMes: await prisma.venda.count({
        where: {
          dataVenda: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        },
      }),
      estoqueAbaixoMinimo: await prisma.item.count({
        where: {
          estoqueAtual: {
            lt: prisma.item.fields.estoqueMinimo,
          },
        },
      }),
    }

    return NextResponse.json(relatorios)
  } catch (error) {
    console.error('Erro ao buscar relatórios:', error)
    return NextResponse.json({ error: 'Erro ao buscar relatórios' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const { tipo, dataInicio, dataFim, filtros } = await req.json()

    let dados: any = []

    switch (tipo) {
      case 'os-pendentes':
        dados = await prisma.ordemServico.findMany({
          where: {
            status: { in: ['ABERTA', 'EM_ANALISE', 'EM_CONSERTO', 'AGUARDANDO_PECAS'] },
            dataAbertura: {
              gte: dataInicio ? new Date(dataInicio) : undefined,
              lte: dataFim ? new Date(dataFim) : undefined,
            },
          },
          include: {
            cliente: true,
            tecnico: true,
            usuario: true,
          },
          orderBy: { dataAbertura: 'desc' },
        })
        break

      case 'desempenho-tecnicos':
        dados = await prisma.tecnico.findMany({
          include: {
            ordensServico: {
              where: {
                status: 'CONCLUIDA',
                dataConclusao: {
                  gte: dataInicio ? new Date(dataInicio) : undefined,
                  lte: dataFim ? new Date(dataFim) : undefined,
                },
              },
            },
          },
        })
        break

      case 'evolucao-os':
        dados = await prisma.ordemServico.groupBy({
          by: ['status'],
          _count: true,
          where: {
            dataAbertura: {
              gte: dataInicio ? new Date(dataInicio) : undefined,
              lte: dataFim ? new Date(dataFim) : undefined,
            },
          },
        })
        break

      case 'estoque':
        dados = await prisma.item.findMany({
          include: { familia: true },
          orderBy: { descricao: 'asc' },
        })
        break

      case 'vendas-pagamento':
        dados = await prisma.venda.findMany({
          where: {
            dataVenda: {
              gte: dataInicio ? new Date(dataInicio) : undefined,
              lte: dataFim ? new Date(dataFim) : undefined,
            },
          },
          include: {
            cliente: true,
            formaPagamento: true,
            condicaoPagamento: true,
          },
          orderBy: { dataVenda: 'desc' },
        })
        break

      default:
        return NextResponse.json({ error: 'Tipo de relatório inválido' }, { status: 400 })
    }

    return NextResponse.json(dados)
  } catch (error) {
    console.error('Erro ao gerar relatório:', error)
    return NextResponse.json({ error: 'Erro ao gerar relatório' }, { status: 500 })
  }
}
