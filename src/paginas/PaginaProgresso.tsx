import { TrendingUp, Target, Calendar, Trophy } from 'lucide-react'
import { CartaoEstatistica, GraficoProgresso, Cartao, CartaoCabecalho, CartaoTitulo, CartaoConteudo, Progresso } from '@/componentes'
import { cursosMock, progressosMock, dadosGraficoMock } from '@/dados'
import { formatarDuracao } from '@/lib/utilitarios'

export function PaginaProgresso() {
  const cursosComProgresso = cursosMock.filter((curso) => progressosMock[curso.id])
  
  const totalHorasEstudadas = cursosComProgresso.reduce((total, curso) => {
    const progresso = progressosMock[curso.id] / 100
    return total + Math.round(curso.duracao * progresso)
  }, 0)

  const mediaProgresso = cursosComProgresso.length > 0
    ? Math.round(
        cursosComProgresso.reduce((total, curso) => total + progressosMock[curso.id], 0) /
        cursosComProgresso.length
      )
    : 0

  return (
    <div className="space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-texto-primario mb-1">
          Meu Progresso
        </h1>
        <p className="text-texto-secundario">
          Acompanhe sua evolucao e mantenha o foco nos seus objetivos.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <CartaoEstatistica
          titulo="Progresso Medio"
          valor={`${mediaProgresso}%`}
          descricao="Em todos os cursos"
          icone={TrendingUp}
          corIcone="primaria"
          tendencia={{ valor: 8, positiva: true }}
        />
        <CartaoEstatistica
          titulo="Meta Semanal"
          valor="85%"
          descricao="14h de 16h"
          icone={Target}
          corIcone="sucesso"
        />
        <CartaoEstatistica
          titulo="Dias Ativos"
          valor="23"
          descricao="Este mes"
          icone={Calendar}
          corIcone="info"
          tendencia={{ valor: 15, positiva: true }}
        />
        <CartaoEstatistica
          titulo="Conquistas"
          valor="12"
          descricao="3 novas este mes"
          icone={Trophy}
          corIcone="alerta"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GraficoProgresso dados={dadosGraficoMock} meta={2} />

        <Cartao>
          <CartaoCabecalho>
            <CartaoTitulo>Progresso por Curso</CartaoTitulo>
          </CartaoCabecalho>
          <CartaoConteudo className="space-y-4">
            {cursosComProgresso.map((curso) => {
              const progresso = progressosMock[curso.id]
              const horasEstudadas = Math.round(curso.duracao * (progresso / 100))
              
              return (
                <div key={curso.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-texto-primario truncate">
                        {curso.titulo}
                      </p>
                      <p className="text-xs text-texto-terciario">
                        {formatarDuracao(horasEstudadas)} de {formatarDuracao(curso.duracao)}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-primaria ml-4">
                      {progresso}%
                    </span>
                  </div>
                  <Progresso value={progresso} />
                </div>
              )
            })}

            {cursosComProgresso.length === 0 && (
              <div className="text-center py-8">
                <p className="text-texto-secundario">
                  Voce ainda nao iniciou nenhum curso.
                </p>
              </div>
            )}
          </CartaoConteudo>
        </Cartao>
      </div>

      <Cartao>
        <CartaoCabecalho>
          <CartaoTitulo>Resumo de Aprendizado</CartaoTitulo>
        </CartaoCabecalho>
        <CartaoConteudo>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-primaria">{formatarDuracao(totalHorasEstudadas)}</p>
              <p className="text-sm text-texto-secundario mt-1">Total Estudado</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-sucesso">{cursosComProgresso.length}</p>
              <p className="text-sm text-texto-secundario mt-1">Cursos Ativos</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-alerta">156</p>
              <p className="text-sm text-texto-secundario mt-1">Aulas Concluidas</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-info">12</p>
              <p className="text-sm text-texto-secundario mt-1">Dias de Sequencia</p>
            </div>
          </div>
        </CartaoConteudo>
      </Cartao>
    </div>
  )
}
