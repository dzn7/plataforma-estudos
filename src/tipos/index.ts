export interface Usuario {
  id: string
  nome: string
  email: string
  avatar?: string
  cargo: 'estudante' | 'instrutor' | 'admin'
  dataCriacao: Date
}

export interface Curso {
  id: string
  titulo: string
  descricao: string
  imagem: string
  instrutor: Usuario
  categoria: string
  nivel: 'iniciante' | 'intermediario' | 'avancado'
  duracao: number
  totalAulas: number
  avaliacao: number
  totalAvaliacoes: number
  preco: number
  desconto?: number
  tags: string[]
  dataCriacao: Date
  ultimaAtualizacao: Date
}

export interface Modulo {
  id: string
  cursoId: string
  titulo: string
  descricao: string
  ordem: number
  aulas: Aula[]
}

export interface Aula {
  id: string
  moduloId: string
  titulo: string
  descricao: string
  duracao: number
  tipo: 'video' | 'texto' | 'quiz'
  ordem: number
  concluida: boolean
  urlVideo?: string
  conteudo?: string
}

export interface Progresso {
  cursoId: string
  usuarioId: string
  aulasCompletas: string[]
  porcentagem: number
  ultimoAcesso: Date
  tempoTotal: number
}

export interface Certificado {
  id: string
  cursoId: string
  usuarioId: string
  dataEmissao: Date
  codigo: string
}

export interface Notificacao {
  id: string
  titulo: string
  mensagem: string
  tipo: 'info' | 'sucesso' | 'alerta' | 'erro'
  lida: boolean
  dataCriacao: Date
}

export interface Estatisticas {
  cursosEmAndamento: number
  cursosConcluidos: number
  certificados: number
  horasEstudadas: number
  sequenciaDias: number
}

export interface FiltrosCurso {
  busca: string
  categoria: string
  nivel: string
  ordenacao: 'relevancia' | 'recentes' | 'populares' | 'avaliacao'
}
