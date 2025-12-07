'use client'

import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import Card from '@/components/Card'
import { BarChart3, FileText, ShoppingCart, Package, DollarSign } from 'lucide-react'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    osAbertas: 0,
    osEmAndamento: 0,
    osConcluidas: 0,
    vendasMes: 0,
    faturamentoMes: 0,
  })

  useEffect(() => {
    // Mantém todos os valores em zero quando o cliente inicia
    // Os valores serão atualizados conforme o cliente usar o sistema
    setStats({
      osAbertas: 0,
      osEmAndamento: 0,
      osConcluidas: 0,
      vendasMes: 0,
      faturamentoMes: 0,
    })
  }, [])

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-2">Visão geral do sistema</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">OS Abertas</p>
                <p className="text-3xl font-bold text-gray-800">{stats.osAbertas}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Em Andamento</p>
                <p className="text-3xl font-bold text-gray-800">{stats.osEmAndamento}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <Package className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Concluídas</p>
                <p className="text-3xl font-bold text-gray-800">{stats.osConcluidas}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Faturamento Mês</p>
                <p className="text-2xl font-bold text-gray-800">
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  }).format(stats.faturamentoMes)}
                </p>
              </div>
              <div className="bg-primary-100 p-3 rounded-full">
                <DollarSign className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Ordens de Serviço Recentes">
            <div className="space-y-3">
              <p className="text-gray-600 text-sm">Nenhuma ordem de serviço recente</p>
            </div>
          </Card>

          <Card title="Vendas Recentes">
            <div className="space-y-3">
              <p className="text-gray-600 text-sm">Nenhuma venda recente</p>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
