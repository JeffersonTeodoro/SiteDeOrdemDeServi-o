import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const ordemServico = await prisma.ordemServico.findUnique({
      where: { id: params.id },
      include: {
        cliente: true,
        tecnico: true,
        usuario: true,
        tipoAtendimento: true,
        defeitoConstatado: true,
        substatus: true,
        itens: {
          include: {
            item: true,
          },
        },
      },
    })

    if (!ordemServico) {
      return NextResponse.json(
        { error: 'Ordem de serviço não encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(ordemServico)
  } catch (error) {
    console.error('Erro ao buscar ordem de serviço:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar ordem de serviço' },
      { status: 500 }
    )
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const data = await req.json()
    const {
      status,
      tecnicoId,
      descricaoSolucao,
      dataPrevisao,
      dataConclusao,
      valorMaoObra,
      observacoes,
    } = data

    const ordemServico = await prisma.ordemServico.update({
      where: { id: params.id },
      data: {
        status,
        tecnicoId,
        descricaoSolucao,
        dataPrevisao: dataPrevisao ? new Date(dataPrevisao) : undefined,
        dataConclusao: dataConclusao ? new Date(dataConclusao) : undefined,
        valorMaoObra,
        observacoes,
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

    return NextResponse.json(ordemServico)
  } catch (error) {
    console.error('Erro ao atualizar ordem de serviço:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar ordem de serviço' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(req)
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    await prisma.ordemServico.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Ordem de serviço excluída com sucesso' })
  } catch (error) {
    console.error('Erro ao excluir ordem de serviço:', error)
    return NextResponse.json(
      { error: 'Erro ao excluir ordem de serviço' },
      { status: 500 }
    )
  }
}
