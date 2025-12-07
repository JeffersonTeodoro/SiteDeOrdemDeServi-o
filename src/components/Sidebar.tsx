'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Home,
  FileText,
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  Warehouse,
  Receipt,
  Settings,
  Bell,
  Key,
  BarChart3,
  ChevronDown,
  LogOut,
} from 'lucide-react'
import { useState } from 'react'

interface MenuItem {
  title: string
  icon: any
  href?: string
  items?: { title: string; href: string }[]
}

const menuItems: MenuItem[] = [
  { title: 'Dashboard', icon: Home, href: '/dashboard' },
  {
    title: 'Ordem de Serviço',
    icon: FileText,
    items: [
      { title: 'Nova Ordem de Serviço', href: '/os/nova' },
      { title: 'Consultar Ordem de Serviço', href: '/os/consultar' },
      { title: 'Listar Análises e Consertos', href: '/os/analises' },
      { title: 'Listar OS em Separação', href: '/os/separacao' },
      { title: 'Agenda', href: '/os/agenda' },
    ],
  },
  {
    title: 'Cadastros',
    icon: Users,
    items: [
      { title: 'Fábricas', href: '/cadastros/fabricas' },
      { title: 'Famílias', href: '/cadastros/familias' },
      { title: 'Revendas', href: '/cadastros/revendas' },
      { title: 'Clientes', href: '/cadastros/clientes' },
      { title: 'Técnicos', href: '/cadastros/tecnicos' },
      { title: 'Fornecedores', href: '/cadastros/fornecedores' },
      { title: 'Transportadoras', href: '/cadastros/transportadoras' },
      { title: 'Itens', href: '/cadastros/itens' },
      { title: 'Defeito Constatado', href: '/cadastros/defeitos' },
      { title: 'Tipo de Atendimento', href: '/cadastros/tipos-atendimento' },
      { title: 'Tipo de Venda', href: '/cadastros/tipos-venda' },
      { title: 'Status de Venda', href: '/cadastros/status-venda' },
      { title: 'Usuários', href: '/cadastros/usuarios' },
      { title: 'Substatus OS', href: '/cadastros/substatus-os' },
    ],
  },
  {
    title: 'Financeiro',
    icon: DollarSign,
    items: [
      { title: 'Cadastrar Lançamento', href: '/financeiro/novo-lancamento' },
      { title: 'Lançamentos', href: '/financeiro/lancamentos' },
      { title: 'Condição de Pagamento', href: '/financeiro/condicoes-pagamento' },
      { title: 'Forma de Pagamento', href: '/financeiro/formas-pagamento' },
    ],
  },
  {
    title: 'Compras',
    icon: Package,
    items: [
      { title: 'Entrada de Produtos', href: '/compras/entrada-produtos' },
    ],
  },
  { title: 'Ponto de Venda (PDV)', icon: ShoppingCart, href: '/pdv' },
  {
    title: 'Vendas',
    icon: ShoppingCart,
    items: [
      { title: 'Nova Venda', href: '/vendas/nova' },
      { title: 'Consultar Vendas', href: '/vendas/consultar' },
      { title: 'Separação de Peças', href: '/vendas/separacao' },
    ],
  },
  {
    title: 'Estoque',
    icon: Warehouse,
    items: [
      { title: 'Entrada de Movimentações', href: '/estoque/movimentacoes' },
      { title: 'Depósitos', href: '/estoque/depositos' },
      { title: 'Transferência entre Depósitos', href: '/estoque/transferencias' },
      { title: 'Solicitações de Movimentação', href: '/estoque/solicitacoes' },
      { title: 'Consulta de Estoque', href: '/estoque/consulta' },
      { title: 'Relatório de Movimentações', href: '/estoque/relatorio' },
    ],
  },
  {
    title: 'Nota Fiscal',
    icon: Receipt,
    items: [
      { title: 'Nova Nota Fiscal', href: '/nf/nova' },
      { title: 'Consultar Notas Fiscais', href: '/nf/consultar' },
      { title: 'Naturezas de Operação', href: '/nf/naturezas' },
      { title: 'Inutilizar Notas Fiscais', href: '/nf/inutilizar' },
      { title: 'Exportar Notas Fiscais', href: '/nf/exportar' },
      { title: 'Exportações Agendadas', href: '/nf/exportacoes-agendadas' },
    ],
  },
  {
    title: 'Configurações',
    icon: Settings,
    items: [
      { title: 'Empresa', href: '/configuracoes/empresa' },
      { title: 'Nota Fiscal', href: '/configuracoes/nota-fiscal' },
      { title: 'Formulário de OS', href: '/configuracoes/formulario-os' },
    ],
  },
  { title: 'Notificações', icon: Bell, href: '/notificacoes' },
  {
    title: 'Credenciais',
    icon: Key,
    items: [
      { title: 'Listagem de Credenciais', href: '/credenciais' },
      { title: 'Configurar Credenciais', href: '/credenciais/configurar' },
    ],
  },
  {
    title: 'Relatórios',
    icon: BarChart3,
    items: [
      { title: 'Ordens de Serviço Pendentes', href: '/relatorios/os-pendentes' },
      { title: 'OS com Peças', href: '/relatorios/os-pecas' },
      { title: 'Usuários', href: '/relatorios/usuarios' },
      { title: 'Produtos Consertados', href: '/relatorios/produtos-consertados' },
      { title: 'Venda Pagamento', href: '/relatorios/venda-pagamento' },
      { title: 'Desempenho dos Técnicos', href: '/relatorios/desempenho-tecnicos' },
      { title: 'Evolução das OS', href: '/relatorios/evolucao-os' },
      { title: 'Listagem de Estoque', href: '/relatorios/listagem-estoque' },
      { title: 'Entrega de Venda Pendente', href: '/relatorios/entrega-pendente' },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (title: string) => {
    setOpenItems(prev =>
      prev.includes(title) ? prev.filter(item => item !== title) : [...prev, title]
    )
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-primary-600">Sistema OS</h1>
        <p className="text-sm text-gray-500">Autorizada Técnica</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        {menuItems.map((item) => (
          <div key={item.title} className="mb-2">
            {item.href ? (
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                  pathname === item.href
                    ? 'bg-primary-100 text-primary-700 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.title}</span>
              </Link>
            ) : (
              <>
                <button
                  onClick={() => toggleItem(item.title)}
                  className="flex items-center justify-between w-full px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5" />
                    <span>{item.title}</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 transition-transform',
                      openItems.includes(item.title) && 'rotate-180'
                    )}
                  />
                </button>
                {openItems.includes(item.title) && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.items?.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className={cn(
                          'block px-4 py-2 rounded-lg text-sm transition-colors',
                          pathname === subItem.href
                            ? 'bg-primary-50 text-primary-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        )}
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  )
}
