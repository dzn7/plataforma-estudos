import { useState, useMemo } from 'react'
import { ListaCursos, FiltrosCurso } from '@/componentes'
import { cursosMock, cursosSalvosMock, progressosMock } from '@/dados'
import type { FiltrosCurso as TipoFiltros } from '@/tipos'

const filtrosIniciais: TipoFiltros = {
  busca: '',
  categoria: 'Todos',
  nivel: '',
  ordenacao: 'relevancia',
}

export function PaginaExplorar() {
  const [filtros, setFiltros] = useState<TipoFiltros>(filtrosIniciais)
  const [cursosSalvos, setCursosSalvos] = useState<string[]>(cursosSalvosMock)

  const cursosFiltrados = useMemo(() => {
    let resultado = [...cursosMock]

    if (filtros.busca) {
      const termoBusca = filtros.busca.toLowerCase()
      resultado = resultado.filter(
        (curso) =>
          curso.titulo.toLowerCase().includes(termoBusca) ||
          curso.descricao.toLowerCase().includes(termoBusca) ||
          curso.tags.some((tag) => tag.toLowerCase().includes(termoBusca))
      )
    }

    if (filtros.categoria && filtros.categoria !== 'Todos') {
      resultado = resultado.filter((curso) => curso.categoria === filtros.categoria)
    }

    if (filtros.nivel) {
      resultado = resultado.filter((curso) => curso.nivel === filtros.nivel)
    }

    switch (filtros.ordenacao) {
      case 'recentes':
        resultado.sort((a, b) => b.dataCriacao.getTime() - a.dataCriacao.getTime())
        break
      case 'populares':
        resultado.sort((a, b) => b.totalAvaliacoes - a.totalAvaliacoes)
        break
      case 'avaliacao':
        resultado.sort((a, b) => b.avaliacao - a.avaliacao)
        break
      default:
        break
    }

    return resultado
  }, [filtros])

  const alterarFiltros = (novosFiltros: Partial<TipoFiltros>) => {
    setFiltros((anterior) => ({ ...anterior, ...novosFiltros }))
  }

  const limparFiltros = () => {
    setFiltros(filtrosIniciais)
  }

  const alternarSalvarCurso = (cursoId: string) => {
    setCursosSalvos((anterior) =>
      anterior.includes(cursoId)
        ? anterior.filter((id) => id !== cursoId)
        : [...anterior, cursoId]
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-texto-primario mb-1">
          Explorar Cursos
        </h1>
        <p className="text-texto-secundario">
          Descubra novos cursos e expanda seus conhecimentos.
        </p>
      </div>

      <FiltrosCurso
        filtros={filtros}
        aoAlterarFiltros={alterarFiltros}
        aoLimparFiltros={limparFiltros}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-texto-secundario">
          {cursosFiltrados.length} curso{cursosFiltrados.length !== 1 ? 's' : ''} encontrado{cursosFiltrados.length !== 1 ? 's' : ''}
        </p>
      </div>

      <ListaCursos
        cursos={cursosFiltrados}
        cursosSalvos={cursosSalvos}
        progressos={progressosMock}
        aoClicarCurso={() => {}}
        aoSalvarCurso={alternarSalvarCurso}
      />
    </div>
  )
}
