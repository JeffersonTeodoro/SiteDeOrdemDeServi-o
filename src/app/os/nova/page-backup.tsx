'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/Layout'
import Card from '@/components/Card'
import Input from '@/components/Input'
import Button from '@/components/Button'
import axios from 'axios'
import { User } from 'lucide-react'

export default function NovaOSPage() {
  const router = useRouter()
  const [carregando, setCarregando] = useState(false)
  const [clientes, setClientes] = useState([])
  const [tecnicos, setTecnicos] = useState([])
  const [tiposAtendimento, setTiposAtendimento] = useState([])
  const [formData, setFormData] = useState({
    dataAbertura: new Date().toISOString().split('T')[0],
    tipoAtendimentoId: '',
    box: '',
    prateleira: '',
    clienteId: '',
    tecnicoId: '',
    equipamento: '',
    modelo: '',
    numeroSerie: '',
    descricaoProblema: '',
  })

  useEffect(() => {
    carregarDados()
  }, [])

  const carregarDados = async () => {
    try {
      const [clientesRes, tecnicosRes, tiposRes] = await Promise.all([
        axios.get('/api/clientes', { withCredentials: true }),
        axios.get('/api/tecnicos', { withCredentials: true }),
        axios.get('/api/tipos-atendimento', { withCredentials: true }),
      ])
      setClientes(clientesRes.data)
      setTecnicos(tecnicosRes.data)
      setTiposAtendimento(tiposRes.data)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setCarregando(true)

    try {
      await axios.post('/api/ordens-servico', formData, {
        withCredentials: true,
      })
      alert('Ordem de serviço criada com sucesso!')
      router.push('/os/consultar')
    } catch (error) {
      console.error('Erro ao criar OS:', error)
      alert('Erro ao criar ordem de serviço')
    } finally {
      setCarregando(false)
    }
  }

  const clienteSelecionado = clientes.find((c: any) => c.id === formData.clienteId) as any

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Nova Ordem de Serviço</h1>
          <p className="text-gray-600 mt-2">Registre uma nova ordem de serviço</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Primeira Linha: Data Abertura, Tipo Atendimento, Box, Prateleira */}
          <Card>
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
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.tipoAtendimentoId}
                  onChange={(e) => setFormData({ ...formData, tipoAtendimentoId: e.target.value })}
                  required
                >
                  <option value="">Selecione o tipo</option>
                  {tiposAtendimento.map((tipo: any) => (
                    <option key={tipo.id} value={tipo.id}>
                      {tipo.descricao}
                    </option>
                  ))}
                </select>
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
          </Card>

          {/* Seleção de Cliente e Técnico */}
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cliente *
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.clienteId}
                  onChange={(e) => setFormData({ ...formData, clienteId: e.target.value })}
                  required
                >
                  <option value="">Selecione um cliente</option>
                  {clientes.map((cliente: any) => (
                    <option key={cliente.id} value={cliente.id}>
                      {cliente.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Técnico
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.tecnicoId}
                  onChange={(e) => setFormData({ ...formData, tecnicoId: e.target.value })}
                >
                  <option value="">Selecione um técnico</option>
                  {tecnicos.map((tecnico: any) => (
                    <option key={tecnico.id} value={tecnico.id}>
                      {tecnico.nome}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Card>

          {/* Dados do Cliente (Exibição) */}
          {clienteSelecionado && (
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
                  <Input
                    value={clienteSelecionado.tipo === 'PESSOA_FISICA' ? 'Física' : 'Jurídica'}
                    readOnly
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CPF
                  </label>
                  <Input
                    value={clienteSelecionado.cpfCnpj || ''}
                    readOnly
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome Cliente
                  </label>
                  <Input
                    value={clienteSelecionado.nome || ''}
                    readOnly
                    disabled
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CEP
                  </label>
                  <Input
                    value={clienteSelecionado.cep || ''}
                    readOnly
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Endereço
                  </label>
                  <Input
                    value={clienteSelecionado.endereco || ''}
                    readOnly
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cidade
                  </label>
                  <Input
                    value={clienteSelecionado.cidade || ''}
                    readOnly
                    disabled
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estado
                  </label>
                  <Input
                    value={clienteSelecionado.estado || ''}
                    readOnly
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Telefone
                  </label>
                  <Input
                    value={clienteSelecionado.telefone || ''}
                    readOnly
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    E-Mail
                  </label>
                  <Input
                    value={clienteSelecionado.email || ''}
                    readOnly
                    disabled
                  />
                </div>
              </div>
            </Card>
          )}

          {/* Equipamento */}
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Equipamento *
                </label>
                <Input
                  value={formData.equipamento}
                  onChange={(e) => setFormData({ ...formData, equipamento: e.target.value })}
                  placeholder="Ex: Notebook, Smartphone"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Modelo
                </label>
                <Input
                  value={formData.modelo}
                  onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
                  placeholder="Ex: Dell Inspiron 15"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Número de Série
                </label>
                <Input
                  value={formData.numeroSerie}
                  onChange={(e) => setFormData({ ...formData, numeroSerie: e.target.value })}
                  placeholder="Ex: ABC123456789"
                />
              </div>
            </div>
          </Card>

          {/* Descrição do Problema */}
          <Card>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição do Problema *
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows={4}
                value={formData.descricaoProblema}
                onChange={(e) => setFormData({ ...formData, descricaoProblema: e.target.value })}
                placeholder="Descreva o problema relatado pelo cliente..."
                required
              />
            </div>
          </Card>

          {/* Botões */}
          <div className="flex gap-4">
            <Button type="submit" disabled={carregando}>
              {carregando ? 'Salvando...' : 'Salvar Ordem de Serviço'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.back()}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
