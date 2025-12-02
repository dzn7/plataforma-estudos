import { CartaoCurso } from './CartaoCurso'
import { EsqueletoCurso } from '@/componentes/ui'
import type { Curso } from '@/tipos'

interface PropriedadesListaCursos {
  cursos: Curso[]
  carregando?: boolean
  cursosSalvos?: string[]
  progressos?: Record<string, number>
  aoClicarCurso?: (curso: Curso) => void
  aoSalvarCurso?: (cursoId: string) => void
}

export function ListaCursos({
  cursos,
  carregando,
  cursosSalvos = [],
  progressos = {},
  aoClicarCurso,
  aoSalvarCurso,
}: PropriedadesListaCursos) {
  if (carregando) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
        {Array.from({ length: 8 }).map((_, indice) => (
          <EsqueletoCurso key={indice} />
        ))}
      </div>
    )
  }

  if (cursos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="h-24 w-24 rounded-full bg-fundo-elevado flex items-center justify-center mb-4">
          <svg
            className="h-12 w-12 text-texto-terciario"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-texto-primario mb-2">
          Nenhum curso encontrado
        </h3>
        <p className="text-texto-secundario max-w-sm">
          Tente ajustar os filtros ou buscar por outros termos para encontrar o curso ideal para voce.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
      {cursos.map((curso) => (
        <CartaoCurso
          key={curso.id}
          curso={curso}
          progresso={progressos[curso.id]}
          salvo={cursosSalvos.includes(curso.id)}
          aoClicar={() => aoClicarCurso?.(curso)}
          aoSalvar={() => aoSalvarCurso?.(curso.id)}
        />
      ))}
    </div>
  )
}
