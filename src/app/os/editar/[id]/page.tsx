'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Layout from '@/components/Layout'
import Card from '@/components/Card'
import Button from '@/components/Button'
import Input from '@/components/Input'
import axios from 'axios'
import { 
  Calendar, Clock, Wrench, User, Phone, 
  MessageSquare, FileText, DollarSign, Package,
  ArrowLeft, Save, Printer, History
} from 'lucide-react'

export default function EditarOSPage() {
  const params = useParams()
  const router = useRouter()
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  
  const [formData, setFormData] = useState({
    // Dados Gerais
    dataAbertura: '',
    tipoAtendimento: '',
    box: '',
    prateleira: '',
    notaFiscalEntrada: '',
    dataNotificacao: '',
    
    // Dados Cliente
    clienteTipo: '',
    clienteCpf: '',
    clienteCodigo: '',
    clienteNome: '',
    clienteCep: '',
    clienteEndereco: '',
    clienteNumero: '',
    clienteComplemento: '',
    clienteBairro: '',
    clienteEstado: '',
    clienteCidade: '',
    clienteTelefone: '',
    clienteCelular: '',
    clienteEmail: '',
    clienteObservacoes: '',
    
    // Dados Portador
    portadorNome: '',
    portadorCpf: '',
    portadorTelefone: '',
    portadorCelular: '',
    portadorEmail: '',
    
    // Produtos
    produtoNome: '',
    produtoSerie: '',
    defeitoReclamado: '',
    numeroPatrimonio: '',
    obsAcessorios: '',
    
    // Defeitos Constatados
    defeitoConstatado: '',
    defeitoConstatadoDescricao: '',
    
    // Peças/Serviços
    pecas: [] as any[],
    
    // Valores
    maoDeObra: 0,
    totalPecasNaoOpcionais: 0,
    totalPecasOpcionais: 0,
    desconto: 0,
    valorFrete: 0,
    totalFinal: 0,
  })

  const [osNumero, setOSNumero] = useState('')
  const [osStatus, setOSStatus] = useState('')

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
      const os = response.data
      setOSNumero(os.numeroOS || params.id)
      setOSStatus(os.status?.descricao || 'Em Análise')
      
      // Preencher formData com os dados da OS
      setFormData({
        ...formData,
        dataAbertura: os.dataAbertura?.split('T')[0] || '',
        tipoAtendimento: os.tipoAtendimento?.descricao || '',
        // Adicione mais campos conforme necessário
      })
    } catch (error) {
      console.error('Erro ao carregar OS:', error)
      alert('Erro ao carregar ordem de serviço')
    } finally {
      setCarregando(false)
    }
  }

  const handleSalvar = async () => {
    setSalvando(true)
    try {
      await axios.put(`/api/ordens-servico/${params.id}`, formData, {
        withCredentials: true,
      })
      alert('Ordem de serviço salva com sucesso!')
    } catch (error) {
      console.error('Erro ao salvar OS:', error)
      alert('Erro ao salvar ordem de serviço')
    } finally {
      setSalvando(false)
    }
  }

  const adicionarPeca = () => {
    setFormData({
      ...formData,
      pecas: [
        ...formData.pecas,
        {
          opcional: false,
          referenciaInterna: '',
          descricao: '',
          valor: 0,
          quantidade: 1,
          estoque: 0,
          reservado: 0,
          reservar: false,
          total: 0,
        }
      ]
    })
  }

  const removerPeca = (index: number) => {
    const novasPecas = formData.pecas.filter((_, i) => i !== index)
    setFormData({ ...formData, pecas: novasPecas })
  }

  if (carregando) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-screen">
          <p>Carregando...</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Editar Ordem De Serviço</h1>
              <p className="text-gray-600 mt-1">
                Ordem De Serviço › Editar Ordem De Serviço › Cadastro
              </p>
            </div>
          </div>
          <Button className="flex items-center gap-2">
            <span>▶</span> Iniciar Trabalho
          </Button>
        </div>

        {/* Botões de Ação */}
        <Card>
          <div className="flex gap-4 flex-wrap">
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <Calendar className="w-5 h-5" />
            </button>
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <Clock className="w-5 h-5" />
            </button>
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <Wrench className="w-5 h-5" />
            </button>
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <User className="w-5 h-5" />
            </button>
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <MessageSquare className="w-5 h-5" />
            </button>
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <FileText className="w-5 h-5" />
            </button>
            <button className="p-3 border rounded-lg hover:bg-gray-50">
              <FileText className="w-5 h-5" />
            </button>
          </div>
        </Card>

        {/* Log OS */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Log OS</h2>
          </div>
          <Button variant="success">Log</Button>
        </Card>

        {/* Botões Gravar, Anexar, Histórico */}
        <div className="flex gap-4">
          <Button onClick={handleSalvar} disabled={salvando}>
            {salvando ? 'Salvando...' : 'Gravar'}
          </Button>
          <Button variant="success">Anexar</Button>
          <Button variant="success">Histórico Da OS</Button>
        </div>

        {/* Dados Gerais */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Dados Gerais</h2>
          </div>
          
          <div className="bg-gray-100 p-4 rounded-lg mb-4">
            <p className="text-sm text-gray-700">OS Nº: {osNumero}</p>
            <p className="text-sm text-gray-700">Status: {osStatus}</p>
            <p className="text-sm text-gray-700">Data digitação: {formData.dataAbertura}</p>
            <p className="text-sm text-gray-700">Cliente cadastrado sem e-mail</p>
          </div>
        </Card>

        {/* Dados Ordem De Serviço */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Dados Ordem De Serviço</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data Abertura *
              </label>
              <Input
                type="date"
                value={formData.dataAbertura}
                onChange={(e) => setFormData({ ...formData, dataAbertura: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo Atendimento *
              </label>
              <Input
                value={formData.tipoAtendimento}
                onChange={(e) => setFormData({ ...formData, tipoAtendimento: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Box
              </label>
              <Input
                placeholder="Box"
                value={formData.box}
                onChange={(e) => setFormData({ ...formData, box: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prateleira
              </label>
              <Input
                placeholder="Prateleira"
                value={formData.prateleira}
                onChange={(e) => setFormData({ ...formData, prateleira: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nota Fiscal Entrada
              </label>
              <Input
                placeholder="Nota Fiscal Entrada"
                value={formData.notaFiscalEntrada}
                onChange={(e) => setFormData({ ...formData, notaFiscalEntrada: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data Notificação
              </label>
              <Input
                type="date"
                placeholder="Data Notificação"
                value={formData.dataNotificacao}
                onChange={(e) => setFormData({ ...formData, dataNotificacao: e.target.value })}
              />
            </div>
          </div>
        </Card>

        {/* Dados Cliente */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <h2 className="text-xl font-semibold">Dados Cliente</h2>
            </div>
            <Button className="text-sm">📋 Histórico De OS's Deste Cliente</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo *
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={formData.clienteTipo}
                onChange={(e) => setFormData({ ...formData, clienteTipo: e.target.value })}
              >
                <option value="Fisica">Física</option>
                <option value="Juridica">Jurídica</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CPF
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="CPF"
                  value={formData.clienteCpf}
                  onChange={(e) => setFormData({ ...formData, clienteCpf: e.target.value })}
                  readOnly
                  className="bg-gray-50"
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                >
                  🔍
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Código Cliente
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Código Cliente"
                  value={formData.clienteCodigo}
                  onChange={(e) => setFormData({ ...formData, clienteCodigo: e.target.value })}
                  readOnly
                  className="bg-gray-50"
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                >
                  🔍
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome Cliente
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Nome Cliente"
                  value={formData.clienteNome}
                  onChange={(e) => setFormData({ ...formData, clienteNome: e.target.value })}
                  readOnly
                  className="bg-gray-50"
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                >
                  🔍
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CEP *
              </label>
              <Input
                placeholder="CEP"
                value={formData.clienteCep}
                onChange={(e) => setFormData({ ...formData, clienteCep: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Endereço *
              </label>
              <Input
                placeholder="Endereço"
                value={formData.clienteEndereco}
                onChange={(e) => setFormData({ ...formData, clienteEndereco: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Numero *
              </label>
              <Input
                placeholder="Numero"
                value={formData.clienteNumero}
                onChange={(e) => setFormData({ ...formData, clienteNumero: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Complemento
              </label>
              <Input
                placeholder="Complemento"
                value={formData.clienteComplemento}
                onChange={(e) => setFormData({ ...formData, clienteComplemento: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bairro *
              </label>
              <Input
                placeholder="Bairro"
                value={formData.clienteBairro}
                onChange={(e) => setFormData({ ...formData, clienteBairro: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estado *
              </label>
              <Input
                placeholder="Estado"
                value={formData.clienteEstado}
                onChange={(e) => setFormData({ ...formData, clienteEstado: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cidade *
              </label>
              <Input
                placeholder="Cidade"
                value={formData.clienteCidade}
                onChange={(e) => setFormData({ ...formData, clienteCidade: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefone
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Telefone"
                  value={formData.clienteTelefone}
                  onChange={(e) => setFormData({ ...formData, clienteTelefone: e.target.value })}
                  readOnly
                  className="bg-gray-50"
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                >
                  🔍
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Celular
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Celular"
                  value={formData.clienteCelular}
                  onChange={(e) => setFormData({ ...formData, clienteCelular: e.target.value })}
                  readOnly
                  className="bg-gray-50"
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                >
                  🔍
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-Mail
              </label>
              <Input
                placeholder="E-Mail"
                value={formData.clienteEmail}
                onChange={(e) => setFormData({ ...formData, clienteEmail: e.target.value })}
                readOnly
                className="bg-gray-50"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Observações Do Cliente
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50"
              rows={3}
              placeholder="Observações Do Cliente"
              value={formData.clienteObservacoes}
              onChange={(e) => setFormData({ ...formData, clienteObservacoes: e.target.value })}
              readOnly
            />
          </div>
        </Card>

        {/* Dados Portador */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Dados Portador</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome Portador
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Nome Portador"
                  value={formData.portadorNome}
                  onChange={(e) => setFormData({ ...formData, portadorNome: e.target.value })}
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                >
                  🔍
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CPF Portador
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="CPF Portador"
                  value={formData.portadorCpf}
                  onChange={(e) => setFormData({ ...formData, portadorCpf: e.target.value })}
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                >
                  🔍
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefone
              </label>
              <Input
                placeholder="Telefone"
                value={formData.portadorTelefone}
                onChange={(e) => setFormData({ ...formData, portadorTelefone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Celular
              </label>
              <Input
                placeholder="Celular"
                value={formData.portadorCelular}
                onChange={(e) => setFormData({ ...formData, portadorCelular: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-Mail
              </label>
              <Input
                placeholder="E-Mail"
                value={formData.portadorEmail}
                onChange={(e) => setFormData({ ...formData, portadorEmail: e.target.value })}
              />
            </div>
          </div>
        </Card>

        {/* Produtos */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Produtos</h2>
          </div>
          
          <div className="mb-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-yellow-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    PRODUTO NOME
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    SÉRIE
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    DEFEITO RECLAMADO
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-2 py-2">
                    <Input
                      value={formData.produtoNome}
                      onChange={(e) => setFormData({ ...formData, produtoNome: e.target.value })}
                      readOnly
                      className="bg-gray-50"
                    />
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <Input
                      value={formData.produtoSerie}
                      onChange={(e) => setFormData({ ...formData, produtoSerie: e.target.value })}
                      readOnly
                      className="bg-gray-50"
                    />
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <Input
                      value={formData.defeitoReclamado}
                      onChange={(e) => setFormData({ ...formData, defeitoReclamado: e.target.value })}
                      readOnly
                      className="bg-gray-50"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número Patrimônio
              </label>
              <Input
                placeholder="Número Patrimônio"
                value={formData.numeroPatrimonio}
                onChange={(e) => setFormData({ ...formData, numeroPatrimonio: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Obs/Acessórios
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={4}
              placeholder="Obs/Acessórios"
              value={formData.obsAcessorios}
              onChange={(e) => setFormData({ ...formData, obsAcessorios: e.target.value })}
            />
          </div>
        </Card>

        {/* Defeitos Constatados */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Defeitos Constatados</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Defeito Constatado
              </label>
              <Input
                value={formData.defeitoConstatado}
                onChange={(e) => setFormData({ ...formData, defeitoConstatado: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Defeito Constatado Descrição
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows={4}
                placeholder="Defeito Constatado Descrição"
                value={formData.defeitoConstatadoDescricao}
                onChange={(e) => setFormData({ ...formData, defeitoConstatadoDescricao: e.target.value })}
              />
            </div>
          </div>
        </Card>

        {/* Peças/Serviços */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5" />
              <h2 className="text-xl font-semibold">Peças/Serviços</h2>
            </div>
            <Button className="text-sm">📋 Lista Básica</Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-yellow-100">
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">OPCIONAL</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">REFERÊNCIA INTERNA</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">PEÇA/SERVIÇO DESCRIÇÃO</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">VALOR</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">QUANTIDADE</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">ESTOQUE</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">RESERVADO</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">RESERVAR?</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">TOTAL</th>
                  <th className="border border-gray-300 px-2 py-2 text-left font-semibold">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {formData.pecas.map((peca, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-2 py-2">
                      <input type="checkbox" checked={peca.opcional} readOnly />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input value={peca.referenciaInterna} readOnly className="bg-gray-50 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input value={peca.descricao} readOnly className="bg-gray-50 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input value={peca.valor} readOnly className="bg-gray-50 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input value={peca.quantidade} readOnly className="bg-gray-50 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-2 py-2 text-blue-600">
                      {peca.estoque}
                    </td>
                    <td className="border border-gray-300 px-2 py-2 text-blue-600">
                      {peca.reservado}
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <input type="checkbox" checked={peca.reservar} readOnly />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      {peca.total}
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <button
                        onClick={() => removerPeca(index)}
                        className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Valores */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Valores</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mão De Obra $
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.maoDeObra}
                onChange={(e) => setFormData({ ...formData, maoDeObra: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Peças Não Opcionais
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.totalPecasNaoOpcionais}
                readOnly
                className="bg-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Peças Opcionais
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.totalPecasOpcionais}
                readOnly
                className="bg-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Desconto $
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.desconto}
                onChange={(e) => setFormData({ ...formData, desconto: parseFloat(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Valor Do Frete $
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.valorFrete}
                onChange={(e) => setFormData({ ...formData, valorFrete: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Final
              </label>
              <Input
                type="number"
                step="0.01"
                value={formData.totalFinal}
                readOnly
                className="bg-gray-100"
              />
            </div>
          </div>
        </Card>

        {/* Anexos */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              <h2 className="text-xl font-semibold">Anexos</h2>
            </div>
            <button className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
              🔄
            </button>
          </div>
          
          <div className="bg-yellow-100 p-4 rounded-lg text-center">
            <p>Sem Anexos</p>
          </div>

          <div className="mt-4">
            <Button variant="success">Anexar</Button>
          </div>
        </Card>

        {/* Histórico De Interações OS */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Histórico De Interações OS</h2>
          </div>
          
          <Button variant="success">Histórico Da OS</Button>
        </Card>

        {/* Cupons */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Cupons</h2>
          </div>
          
          <div className="flex gap-4">
            <Button variant="success">Cupom Abertura</Button>
            <Button variant="success">Cupom Autorização</Button>
          </div>
        </Card>

        {/* Botões Finais */}
        <div className="flex gap-4 pb-6">
          <Button onClick={handleSalvar} disabled={salvando}>
            {salvando ? 'Salvando...' : 'Gravar'}
          </Button>
          <Button variant="success">Log</Button>
          <Button variant="success">Imprimir</Button>
        </div>
      </div>
    </Layout>
  )
}
