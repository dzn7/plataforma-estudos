import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Botao, Entrada, Distintivo } from '@/componentes/ui'
import type { FiltrosCurso as TipoFiltros } from '@/tipos'

interface PropriedadesFiltros {
  filtros: TipoFiltros
  aoAlterarFiltros: (filtros: Partial<TipoFiltros>) => void
  aoLimparFiltros: () => void
}

const categorias = [
  'Todos',
  'Desenvolvimento',
  'Design',
  'Marketing',
  'Negocios',
  'Dados',
  'Idiomas',
]

const niveis = [
  { valor: '', rotulo: 'Todos os niveis' },
  { valor: 'iniciante', rotulo: 'Iniciante' },
  { valor: 'intermediario', rotulo: 'Intermediario' },
  { valor: 'avancado', rotulo: 'Avancado' },
]

const ordenacoes = [
  { valor: 'relevancia', rotulo: 'Relevancia' },
  { valor: 'recentes', rotulo: 'Mais recentes' },
  { valor: 'populares', rotulo: 'Mais populares' },
  { valor: 'avaliacao', rotulo: 'Melhor avaliados' },
]

export function FiltrosCurso({ filtros, aoAlterarFiltros, aoLimparFiltros }: PropriedadesFiltros) {
  const temFiltrosAtivos = filtros.busca || filtros.categoria !== 'Todos' || filtros.nivel

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-texto-terciario" />
          <Entrada
            placeholder="Buscar cursos..."
            value={filtros.busca}
            onChange={(e) => aoAlterarFiltros({ busca: e.target.value })}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={filtros.nivel}
            onChange={(e) => aoAlterarFiltros({ nivel: e.target.value })}
            className="h-10 px-3 rounded-lg border border-borda bg-fundo-card text-texto-primario text-sm focus:outline-none focus:ring-2 focus:ring-primaria"
          >
            {niveis.map((nivel) => (
              <option key={nivel.valor} value={nivel.valor}>
                {nivel.rotulo}
              </option>
            ))}
          </select>

          <select
            value={filtros.ordenacao}
            onChange={(e) => aoAlterarFiltros({ ordenacao: e.target.value as TipoFiltros['ordenacao'] })}
            className="h-10 px-3 rounded-lg border border-borda bg-fundo-card text-texto-primario text-sm focus:outline-none focus:ring-2 focus:ring-primaria"
          >
            {ordenacoes.map((ordenacao) => (
              <option key={ordenacao.valor} value={ordenacao.valor}>
                {ordenacao.rotulo}
              </option>
            ))}
          </select>

          <Botao variante="secundario" tamanho="icone">
            <SlidersHorizontal className="h-4 w-4" />
          </Botao>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {categorias.map((categoria) => (
          <Botao
            key={categoria}
            variante={filtros.categoria === categoria ? 'primario' : 'secundario'}
            tamanho="pequeno"
            onClick={() => aoAlterarFiltros({ categoria })}
          >
            {categoria}
          </Botao>
        ))}

        {temFiltrosAtivos && (
          <Botao
            variante="fantasma"
            tamanho="pequeno"
            onClick={aoLimparFiltros}
            className="text-erro hover:text-erro"
          >
            <X className="h-3 w-3 mr-1" />
            Limpar filtros
          </Botao>
        )}
      </div>

      {temFiltrosAtivos && (
        <div className="flex flex-wrap gap-2">
          {filtros.busca && (
            <Distintivo variante="primario" className="gap-1">
              Busca: {filtros.busca}
              <button onClick={() => aoAlterarFiltros({ busca: '' })}>
                <X className="h-3 w-3" />
              </button>
            </Distintivo>
          )}
          {filtros.nivel && (
            <Distintivo variante="primario" className="gap-1">
              Nivel: {niveis.find((n) => n.valor === filtros.nivel)?.rotulo}
              <button onClick={() => aoAlterarFiltros({ nivel: '' })}>
                <X className="h-3 w-3" />
              </button>
            </Distintivo>
          )}
        </div>
      )}
    </div>
  )
}
