'use client'

import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import Card from '@/components/Card'
import Button from '@/components/Button'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/Table'
import Badge from '@/components/Badge'
import axios from 'axios'
import { Plus, Search } from 'lucide-react'
import Link from 'next/link'

export default function ConsultarOSPage() {
  const [ordensServico, setOrdensServico] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [filtro, setFiltro] = useState('')

  useEffect(() => {
    carregarOS()
  }, [])

  const carregarOS = async () => {
    try {
      const response = await axios.get('/api/ordens-servico', {
        withCredentials: true,
      })
      setOrdensServico(response.data)
    } catch (error) {
      console.error('Erro ao carregar OS:', error)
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

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Consultar Ordens de Serviço</h1>
            <p className="text-gray-600 mt-2">Visualize e gerencie todas as OS</p>
          </div>
          <Link href="/os/nova">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nova OS
            </Button>
          </Link>
        </div>

        <Card>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por número, cliente..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={filtro}
                onChange={(e) => setFiltro(e.target.value)}
              />
            </div>
          </div>

          {carregando ? (
            <p className="text-center py-8 text-gray-600">Carregando...</p>
          ) : ordensServico.length === 0 ? (
            <p className="text-center py-8 text-gray-600">Nenhuma ordem de serviço encontrada</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Número</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Equipamento</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data Abertura</TableHead>
                  <TableHead>Valor Total</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ordensServico.map((os: any) => (
                  <TableRow key={os.id}>
                    <TableCell>{os.numero}</TableCell>
                    <TableCell>{os.cliente?.nome}</TableCell>
                    <TableCell>{os.equipamento}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(os.status)}>
                        {formatStatus(os.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(os.dataAbertura).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell>
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      }).format(Number(os.valorTotal))}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Link href={`/os/${os.id}`}>
                          <Button size="sm" variant="secondary">
                            Ver
                          </Button>
                        </Link>
                        <Link href={`/os/editar/${os.id}`}>
                          <Button size="sm">
                            Editar
                          </Button>
                        </Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>
    </Layout>
  )
}
