'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Layout from '@/components/Layout'
import Card from '@/components/Card'
import Button from '@/components/Button'
import Input from '@/components/Input'
import Badge from '@/components/Badge'
import axios from 'axios'
import { ArrowLeft, Printer, Edit, User } from 'lucide-react'

export default function DetalhesOSPage() {
  const params = useParams()
  const router = useRouter()
  const [os, setOS] = useState<any>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    if (params.id) {
      carregarOS()
    }
  }, [params.id])

  const carregarOS = async () => {
    try {
      const response = await axios.get(`/api/ordens-servico/${params.id}`, {
        withCredentials: true,
      })
      setOS(response.data)
    } catch (error) {
      console.error('Erro ao carregar OS:', error)
      alert('Erro ao carregar ordem de serviço')
    } finally {
      setCarregando(false)
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'ABERTA':
        return 'info'
      case 'EM_ANALISE':
      case 'EM_CONSERTO':
        return 'warning'
      case 'CONCLUIDA':
      case 'ENTREGUE':
        return 'success'
      case 'CANCELADA':
        return 'danger'
      default:
        return 'default'
    }
  }

  const formatStatus = (status: string) => {
    return status.replace(/_/g, ' ')
  }

  if (carregando) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-600">Carregando...</p>
        </div>
      </Layout>
    )
  }

  if (!os) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-600">Ordem de serviço não encontrada</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <Button
              variant="secondary"
              onClick={() => router.back()}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <h1 className="text-3xl font-bold text-gray-800">
              Ordem de Serviço #{os.numero}
            </h1>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary">
              <Printer className="w-4 h-4 mr-2" />
              Imprimir
            </Button>
            <Button>
              <Edit className="w-4 h-4 mr-2" />
              Editar
            </Button>
          </div>
        </div>

        {/* Primeira Linha: Data Abertura, Tipo Atendimento, Box, Prateleira */}
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data Abertura *
              </label>
              <Input
                type="date"
                value={new Date(os.dataAbertura).toISOString().split('T')[0]}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo Atendimento *
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                value={os.tipoAtendimentoId || ''}
                disabled
              >
                <option value="">{os.tipoAtendimento?.descricao || 'Não informado'}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Box
              </label>
              <Input
                placeholder="Box"
                value={os.box || ''}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prateleira
              </label>
              <Input
                placeholder="Prateleira"
                value={os.prateleira || ''}
                readOnly
              />
            </div>
          </div>
        </Card>

        {/* Dados Cliente */}
        <Card>
          <div className="flex items-center mb-4">
            <User className="w-5 h-5 mr-2" />
            <h2 className="text-xl font-semibold">Dados Cliente</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo *
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              >
                <option>Física</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CPF
              </label>
              <Input
                placeholder="CPF"
                value={os.cliente?.cpfCnpj || ''}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Código Cliente
              </label>
              <Input
                placeholder="Código Cliente"
                value={os.clienteId || ''}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome Cliente
              </label>
              <Input
                placeholder="Nome Cliente"
                value={os.cliente?.nome || ''}
                readOnly
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">CEP *</span>
              </label>
              <Input
                placeholder="CEP"
                value={os.cliente?.cep || ''}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">Endereço *</span>
              </label>
              <Input
                placeholder="Endereço"
                value={os.cliente?.endereco || ''}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">Numero *</span>
              </label>
              <Input
                placeholder="Numero"
                readOnly
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Complemento
              </label>
              <Input
                placeholder="Complemento"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">Bairro *</span>
              </label>
              <Input
                placeholder="Bairro"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">Estado *</span>
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              >
                <option>{os.cliente?.estado || ''}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">Cidade *</span>
              </label>
              <Input
                placeholder="Cidade"
                value={os.cliente?.cidade || ''}
                readOnly
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefone
              </label>
              <Input
                placeholder="Telefone"
                value={os.cliente?.telefone || ''}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Celular
              </label>
              <Input
                placeholder="Celular"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-Mail
              </label>
              <Input
                placeholder="E-Mail"
                value={os.cliente?.email || ''}
                readOnly
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Observações Do Cliente
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
              rows={3}
              placeholder="Observações Do Cliente"
              readOnly
            />
          </div>
        </Card>

        {/* Dados Portador */}
        <Card>
          <div className="flex items-center mb-4">
            <User className="w-5 h-5 mr-2" />
            <h2 className="text-xl font-semibold">Dados Portador</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome Portador
              </label>
              <Input
                placeholder="Nome Portador"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CPF Portador
              </label>
              <Input
                placeholder="CPF Portador"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefone
              </label>
              <Input
                placeholder="Telefone"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Celular
              </label>
              <Input
                placeholder="Celular"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-Mail
              </label>
              <Input
                placeholder="E-Mail"
                readOnly
              />
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  )
}
