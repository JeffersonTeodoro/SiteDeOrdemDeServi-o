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
  const [numeroOS, setNumeroOS] = useState<string>('')
  const [cepClienteValido, setCepClienteValido] = useState(true)
  const [cepGarantiaValido, setCepGarantiaValido] = useState(true)
  const [cpfValido, setCpfValido] = useState(true)
  const [formData, setFormData] = useState({
    dataAbertura: new Date().toISOString().split('T')[0],
    tipoAtendimentoId: '',
    box: '',
    prateleira: '',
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
    // Dados Garantia
    garantiaFabrica: '',
    garantiaNumeroNF: '',
    garantiaDataCompra: '',
    garantiaCnpjRevenda: '',
    garantiaNomeRevenda: '',
    garantiaCep: '',
    garantiaEndereco: '',
    garantiaNumero: '',
    garantiaBairro: '',
    garantiaCidade: '',
    garantiaEstado: '',
    garantiaTelefone: '',
  })

  useEffect(() => {
    carregarDados()
  }, [])

  const carregarDados = async () => {
    try {
      const [clientesRes, tecnicosRes, tiposRes, ordensRes] = await Promise.all([
        axios.get('/api/clientes', { withCredentials: true }),
        axios.get('/api/tecnicos', { withCredentials: true }),
        axios.get('/api/tipos-atendimento', { withCredentials: true }),
        axios.get('/api/ordens-servico', { withCredentials: true }),
      ])
      setClientes(clientesRes.data)
      setTecnicos(tecnicosRes.data)
      setTiposAtendimento(tiposRes.data)
      
      // Calcular próximo número da OS
      const ultimaOS = ordensRes.data[0] // Já vem ordenada por criadoEm desc
      const proximoNumero = ultimaOS 
        ? parseInt(ultimaOS.numero.replace('OS', '')) + 1 
        : 1
      setNumeroOS(`OS${proximoNumero.toString().padStart(6, '0')}`)
      
      console.log('Tipos de atendimento carregados:', tiposRes.data)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    }
  }

  // Validação de CPF
  const validarCPF = (cpf: string): boolean => {
    cpf = cpf.replace(/[^\d]/g, '')
    
    if (cpf.length !== 11) return false
    if (/^(\d)\1{10}$/.test(cpf)) return false

    let soma = 0
    for (let i = 0; i < 9; i++) {
      soma += parseInt(cpf.charAt(i)) * (10 - i)
    }
    let resto = (soma * 10) % 11
    if (resto === 10 || resto === 11) resto = 0
    if (resto !== parseInt(cpf.charAt(9))) return false

    soma = 0
    for (let i = 0; i < 10; i++) {
      soma += parseInt(cpf.charAt(i)) * (11 - i)
    }
    resto = (soma * 10) % 11
    if (resto === 10 || resto === 11) resto = 0
    if (resto !== parseInt(cpf.charAt(10))) return false

    return true
  }

  // Buscar endereço por CEP
  const buscarCEP = async (cep: string, tipo: 'cliente' | 'garantia'): Promise<boolean> => {
    const cepLimpo = cep.replace(/[^\d]/g, '')
    
    if (cepLimpo.length !== 8) {
      if (tipo === 'cliente') {
        setCepClienteValido(false)
      } else {
        setCepGarantiaValido(false)
      }
      return false
    }

    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      
      if (response.data.erro) {
        alert('CEP não encontrado')
        if (tipo === 'cliente') {
          setCepClienteValido(false)
        } else {
          setCepGarantiaValido(false)
        }
        return false
      }

      if (tipo === 'cliente') {
        setFormData(prev => ({
          ...prev,
          clienteEndereco: response.data.logradouro,
          clienteBairro: response.data.bairro,
          clienteCidade: response.data.localidade,
          clienteEstado: response.data.uf,
          clienteComplemento: response.data.complemento,
        }))
        setCepClienteValido(true)
      } else {
        setFormData(prev => ({
          ...prev,
          garantiaEndereco: response.data.logradouro,
          garantiaBairro: response.data.bairro,
          garantiaCidade: response.data.localidade,
          garantiaEstado: response.data.uf,
        }))
        setCepGarantiaValido(true)
      }
      return true
    } catch (error) {
      console.error('Erro ao buscar CEP:', error)
      alert('Erro ao buscar CEP')
      if (tipo === 'cliente') {
        setCepClienteValido(false)
      } else {
        setCepGarantiaValido(false)
      }
      return false
    }
  }

  // Handler para CPF com validação
  const handleCPFChange = (cpf: string) => {
    setFormData({ ...formData, clienteCpf: cpf })
    
    const cpfLimpo = cpf.replace(/[^\d]/g, '')
    
    if (cpfLimpo.length === 0) {
      setCpfValido(true)
      return
    }
    
    if (cpfLimpo.length === 11) {
      if (!validarCPF(cpfLimpo)) {
        alert('CPF inválido!')
        setCpfValido(false)
      } else {
        setCpfValido(true)
      }
    } else {
      setCpfValido(false)
    }
  }

  // Handler para CEP Cliente com busca automática
  const handleCEPClienteChange = (cep: string) => {
    const cepLimpo = cep.replace(/[^\d]/g, '')
    setFormData(prev => ({ ...prev, clienteCep: cepLimpo }))
    
    if (cepLimpo.length === 8) {
      buscarCEP(cepLimpo, 'cliente')
    }
  }

  // Handler para CEP Garantia com busca automática
  const handleCEPGarantiaChange = (cep: string) => {
    const cepLimpo = cep.replace(/[^\d]/g, '')
    setFormData(prev => ({ ...prev, garantiaCep: cepLimpo }))
    
    if (cepLimpo.length === 8) {
      buscarCEP(cepLimpo, 'garantia')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validar CPF - apenas se preenchido
    const cpfLimpo = formData.clienteCpf.replace(/[^\d]/g, '')
    if (cpfLimpo.length > 0 && cpfLimpo.length !== 11) {
      alert('CPF deve ter 11 dígitos!')
      return
    }
    if (cpfLimpo.length === 11 && !cpfValido) {
      alert('CPF inválido!')
      return
    }

    setCarregando(true)

    try {
      // 1. Criar ou buscar o cliente
      const clienteData = {
        nome: formData.clienteNome,
        cpfCnpj: cpfLimpo || null,
        telefone: formData.clienteTelefone || null,
        email: formData.clienteEmail || null,
        endereco: formData.clienteEndereco || null,
        cidade: formData.clienteCidade || null,
        estado: formData.clienteEstado || null,
        cep: formData.clienteCep || null,
        tipo: formData.clienteTipo === 'PF' ? 'PESSOA_FISICA' : 'PESSOA_JURIDICA',
      }

      const clienteResponse = await axios.post('/api/clientes', clienteData, {
        withCredentials: true,
      })
      const clienteId = clienteResponse.data.id

      // 2. Criar a ordem de serviço
      const osData = {
        clienteId,
        tipoAtendimentoId: formData.tipoAtendimentoId || null,
        tecnicoId: null, // Pode adicionar seleção de técnico depois
        dataAbertura: new Date(formData.dataAbertura),
        observacoes: `Box: ${formData.box || 'N/A'}, Prateleira: ${formData.prateleira || 'N/A'}\nTelefone: ${formData.clienteTelefone || 'N/A'}\nCelular: ${formData.clienteCelular || 'N/A'}\nObservações: ${formData.clienteObservacoes || 'N/A'}`,
      }

      await axios.post('/api/ordens-servico', osData, {
        withCredentials: true,
      })
      
      alert('Ordem de serviço criada com sucesso!')
      router.push('/os/consultar')
    } catch (error: any) {
      console.error('Erro ao criar OS:', error)
      if (error.response?.data?.error) {
        alert(`Erro: ${error.response.data.error}`)
      } else {
        alert('Erro ao criar ordem de serviço')
      }
    } finally {
      setCarregando(false)
    }
  }

  // Verifica se o tipo selecionado é GARANTIA DA FÁBRICA
  const tipoSelecionado = tiposAtendimento.find((t: any) => t.id === formData.tipoAtendimentoId) as any
  const mostrarGarantia = tipoSelecionado?.descricao === 'GARANTIA DA FÁBRICA'

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Nova Ordem de Serviço</h1>
          <p className="text-gray-600 mt-2">Registre uma nova ordem de serviço</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Primeira Linha: Número OS, Data Abertura, Tipo Atendimento, Box, Prateleira */}
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Número OS
                </label>
                <Input
                  type="text"
                  value={numeroOS}
                  disabled
                  className="bg-gray-100 font-semibold text-lg"
                />
              </div>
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

          {/* Garantia - Só aparece se o tipo for GARANTIA DA FÁBRICA */}
          {mostrarGarantia && (
            <Card>
              <div className="flex items-center mb-4">
                <span className="w-5 h-5 mr-2 text-xl">ℹ️</span>
                <h2 className="text-xl font-semibold">Garantia</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-red-500 mb-1">
                    Fábrica *
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={formData.garantiaFabrica}
                    onChange={(e) => setFormData({ ...formData, garantiaFabrica: e.target.value })}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="Samsung">Samsung</option>
                    <option value="LG">LG</option>
                    <option value="Apple">Apple</option>
                    <option value="Dell">Dell</option>
                    <option value="HP">HP</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-red-500 mb-1">
                    Número NF *
                  </label>
                  <Input
                    placeholder="Número NF"
                    value={formData.garantiaNumeroNF}
                    onChange={(e) => setFormData({ ...formData, garantiaNumeroNF: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data Da Compra
                  </label>
                  <Input
                    type="date"
                    placeholder="Data Da Compra"
                    value={formData.garantiaDataCompra}
                    onChange={(e) => setFormData({ ...formData, garantiaDataCompra: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CNPJ Revenda
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="CNPJ Revenda"
                      value={formData.garantiaCnpjRevenda}
                      onChange={(e) => setFormData({ ...formData, garantiaCnpjRevenda: e.target.value })}
                    />
                    <button
                      type="button"
                      className="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                    >
                      🔍
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome Revenda
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Nome Revenda"
                      value={formData.garantiaNomeRevenda}
                      onChange={(e) => setFormData({ ...formData, garantiaNomeRevenda: e.target.value })}
                    />
                    <button
                      type="button"
                      className="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                    >
                      🔍
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CEP
                  </label>
                  <Input
                    type="text"
                    placeholder="CEP (8 dígitos)"
                    value={formData.garantiaCep}
                    onChange={(e) => handleCEPGarantiaChange(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-red-500 mb-1">
                    Endereço *
                  </label>
                  <Input
                    placeholder="Endereço"
                    value={formData.garantiaEndereco}
                    onChange={(e) => setFormData({ ...formData, garantiaEndereco: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-red-500 mb-1">
                    Número *
                  </label>
                  <Input
                    placeholder="Número"
                    value={formData.garantiaNumero}
                    onChange={(e) => setFormData({ ...formData, garantiaNumero: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-red-500 mb-1">
                    Bairro *
                  </label>
                  <Input
                    placeholder="Bairro"
                    value={formData.garantiaBairro}
                    onChange={(e) => setFormData({ ...formData, garantiaBairro: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-red-500 mb-1">
                    Cidade *
                  </label>
                  <Input
                    placeholder="Cidade"
                    value={formData.garantiaCidade}
                    onChange={(e) => setFormData({ ...formData, garantiaCidade: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-red-500 mb-1">
                    Estado *
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={formData.garantiaEstado}
                    onChange={(e) => setFormData({ ...formData, garantiaEstado: e.target.value })}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="AC">AC</option>
                    <option value="AL">AL</option>
                    <option value="AP">AP</option>
                    <option value="AM">AM</option>
                    <option value="BA">BA</option>
                    <option value="CE">CE</option>
                    <option value="DF">DF</option>
                    <option value="ES">ES</option>
                    <option value="GO">GO</option>
                    <option value="MA">MA</option>
                    <option value="MT">MT</option>
                    <option value="MS">MS</option>
                    <option value="MG">MG</option>
                    <option value="PA">PA</option>
                    <option value="PB">PB</option>
                    <option value="PR">PR</option>
                    <option value="PE">PE</option>
                    <option value="PI">PI</option>
                    <option value="RJ">RJ</option>
                    <option value="RN">RN</option>
                    <option value="RS">RS</option>
                    <option value="RO">RO</option>
                    <option value="RR">RR</option>
                    <option value="SC">SC</option>
                    <option value="SP">SP</option>
                    <option value="SE">SE</option>
                    <option value="TO">TO</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Telefone
                  </label>
                  <Input
                    placeholder="Telefone"
                    value={formData.garantiaTelefone}
                    onChange={(e) => setFormData({ ...formData, garantiaTelefone: e.target.value })}
                  />
                </div>
              </div>
            </Card>
          )}

          {/* Dados Cliente */}
          <Card>
            <div className="flex items-center mb-4">
              <User className="w-5 h-5 mr-2" />
              <h2 className="text-xl font-semibold">Dados Cliente</h2>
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
                  required
                >
                  <option value="">Selecione</option>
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
                    onChange={(e) => handleCPFChange(e.target.value)}
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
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
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    🔍
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CEP
                </label>
                <Input
                  type="text"
                  placeholder="CEP (8 dígitos)"
                  value={formData.clienteCep}
                  onChange={(e) => handleCEPClienteChange(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1 text-red-500">
                  Endereço *
                </label>
                <Input
                  placeholder="Endereço"
                  value={formData.clienteEndereco}
                  onChange={(e) => setFormData({ ...formData, clienteEndereco: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-red-500">
                  Numero *
                </label>
                <Input
                  placeholder="Numero"
                  value={formData.clienteNumero}
                  onChange={(e) => setFormData({ ...formData, clienteNumero: e.target.value })}
                  required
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
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-red-500">
                  Bairro *
                </label>
                <Input
                  placeholder="Bairro"
                  value={formData.clienteBairro}
                  onChange={(e) => setFormData({ ...formData, clienteBairro: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-red-500">
                  Estado *
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.clienteEstado}
                  onChange={(e) => setFormData({ ...formData, clienteEstado: e.target.value })}
                  required
                >
                  <option value="">Selecione</option>
                  <option value="AC">AC</option>
                  <option value="AL">AL</option>
                  <option value="AP">AP</option>
                  <option value="AM">AM</option>
                  <option value="BA">BA</option>
                  <option value="CE">CE</option>
                  <option value="DF">DF</option>
                  <option value="ES">ES</option>
                  <option value="GO">GO</option>
                  <option value="MA">MA</option>
                  <option value="MT">MT</option>
                  <option value="MS">MS</option>
                  <option value="MG">MG</option>
                  <option value="PA">PA</option>
                  <option value="PB">PB</option>
                  <option value="PR">PR</option>
                  <option value="PE">PE</option>
                  <option value="PI">PI</option>
                  <option value="RJ">RJ</option>
                  <option value="RN">RN</option>
                  <option value="RS">RS</option>
                  <option value="RO">RO</option>
                  <option value="RR">RR</option>
                  <option value="SC">SC</option>
                  <option value="SP">SP</option>
                  <option value="SE">SE</option>
                  <option value="TO">TO</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-red-500">
                  Cidade *
                </label>
                <Input
                  placeholder="Cidade"
                  value={formData.clienteCidade}
                  onChange={(e) => setFormData({ ...formData, clienteCidade: e.target.value })}
                  required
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
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    🔍
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  E-Mail
                  <span className="text-gray-400 text-xs ml-2">📧 Caso mais de um, separar por vir...</span>
                </label>
                <Input
                  placeholder="E-Mail"
                  value={formData.clienteEmail}
                  onChange={(e) => setFormData({ ...formData, clienteEmail: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observações Do Cliente
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows={3}
                placeholder="Observações Do Cliente"
                value={formData.clienteObservacoes}
                onChange={(e) => setFormData({ ...formData, clienteObservacoes: e.target.value })}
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
                <Input placeholder="Nome Portador" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CPF Portador
                </label>
                <Input placeholder="CPF Portador" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Telefone
                </label>
                <Input placeholder="Telefone" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Celular
                </label>
                <Input placeholder="Celular" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  E-Mail
                </label>
                <Input placeholder="E-Mail" />
              </div>
            </div>
          </Card>

          {/* Dados Técnico */}
          <Card>
            <div className="flex items-center mb-4">
              <User className="w-5 h-5 mr-2" />
              <h2 className="text-xl font-semibold">Dados Técnico</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome Técnico
                </label>
                <Input placeholder="Nome Técnico" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CPF Técnico
                </label>
                <Input placeholder="CPF Técnico" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Telefone
                </label>
                <Input placeholder="Telefone" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Celular
                </label>
                <Input placeholder="Celular" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  E-Mail
                </label>
                <Input placeholder="E-Mail" />
              </div>
            </div>
          </Card>

          {/* Produtos */}
          <Card>
            <div className="flex items-center mb-4">
              <User className="w-5 h-5 mr-2" />
              <h2 className="text-xl font-semibold">Produtos</h2>
            </div>
            
            {/* Tabela de Produtos */}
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
                      <Input placeholder="" />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input placeholder="" />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input placeholder="" />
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
                <Input placeholder="Número Patrimônio" />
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
              />
            </div>
          </Card>

          {/* Botões */}
          <div className="flex gap-4">
            <Button type="submit" disabled={carregando}>
              {carregando ? 'Salvando...' : 'Gravar'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
