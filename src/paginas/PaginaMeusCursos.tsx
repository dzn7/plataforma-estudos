import { useState } from 'react'
import { ListaCursos, Botao } from '@/componentes'
import { cursosMock, progressosMock, cursosSalvosMock } from '@/dados'
import { cn } from '@/lib/utilitarios'

type AbaAtiva = 'em_andamento' | 'concluidos' | 'salvos'

export function PaginaMeusCursos() {
  const [abaAtiva, setAbaAtiva] = useState<AbaAtiva>('em_andamento')
  const [cursosSalvos, setCursosSalvos] = useState<string[]>(cursosSalvosMock)

  const cursosEmAndamento = cursosMock.filter(
    (curso) => progressosMock[curso.id] && progressosMock[curso.id] < 100
  )

  const cursosConcluidos = cursosMock.filter(
    (curso) => progressosMock[curso.id] === 100
  )

  const cursosSalvosLista = cursosMock.filter((curso) => cursosSalvos.includes(curso.id))

  const abas = [
    { id: 'em_andamento' as const, rotulo: 'Em Andamento', quantidade: cursosEmAndamento.length },
    { id: 'concluidos' as const, rotulo: 'Concluidos', quantidade: cursosConcluidos.length },
    { id: 'salvos' as const, rotulo: 'Salvos', quantidade: cursosSalvosLista.length },
  ]

  const obterCursosAtivos = () => {
    switch (abaAtiva) {
      case 'em_andamento':
        return cursosEmAndamento
      case 'concluidos':
        return cursosConcluidos
      case 'salvos':
        return cursosSalvosLista
      default:
        return []
    }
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
          Meus Cursos
        </h1>
        <p className="text-texto-secundario">
          Gerencie seus cursos e acompanhe seu progresso.
        </p>
      </div>

      <div className="flex gap-2 border-b border-borda pb-px">
        {abas.map((aba) => (
          <Botao
            key={aba.id}
            variante="fantasma"
            className={cn(
              'rounded-none border-b-2 border-transparent px-4',
              abaAtiva === aba.id && 'border-primaria text-primaria hover:text-primaria'
            )}
            onClick={() => setAbaAtiva(aba.id)}
          >
            {aba.rotulo}
            <span
              className={cn(
                'ml-2 px-2 py-0.5 rounded-full text-xs',
                abaAtiva === aba.id
                  ? 'bg-primaria-suave text-primaria'
                  : 'bg-fundo-elevado text-texto-terciario'
              )}
            >
              {aba.quantidade}
            </span>
          </Botao>
        ))}
      </div>

      <ListaCursos
        cursos={obterCursosAtivos()}
        cursosSalvos={cursosSalvos}
        progressos={progressosMock}
        aoClicarCurso={() => {}}
        aoSalvarCurso={alternarSalvarCurso}
      />
    </div>
  )
}
