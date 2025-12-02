import { BookOpen, Award, Clock, Flame, ArrowRight } from 'lucide-react'
import {
  CartaoEstatistica,
  CursoEmAndamento,
  AtividadeRecente,
  GraficoProgresso,
  ListaCursos,
  Botao,
} from '@/componentes'
import { cursosMock, progressosMock, atividadesMock, dadosGraficoMock } from '@/dados'

export function PaginaInicio() {
  const cursosEmAndamento = cursosMock.filter((curso) => progressosMock[curso.id])
  const cursosRecomendados = cursosMock.filter((curso) => !progressosMock[curso.id]).slice(0, 4)

  return (
    <div className="space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-texto-primario mb-1">
          Bem-vindo de volta, Derick
        </h1>
        <p className="text-texto-secundario">
          Continue de onde parou e alcance seus objetivos de aprendizado.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <CartaoEstatistica
          titulo="Cursos em Andamento"
          valor={3}
          descricao="2 proximos de concluir"
          icone={BookOpen}
          corIcone="primaria"
        />
        <CartaoEstatistica
          titulo="Certificados"
          valor={7}
          descricao="1 novo este mes"
          icone={Award}
          corIcone="sucesso"
          tendencia={{ valor: 14, positiva: true }}
        />
        <CartaoEstatistica
          titulo="Horas Estudadas"
          valor="48h"
          descricao="Esta semana"
          icone={Clock}
          corIcone="info"
          tendencia={{ valor: 23, positiva: true }}
        />
        <CartaoEstatistica
          titulo="Sequencia"
          valor="12 dias"
          descricao="Recorde pessoal!"
          icone={Flame}
          corIcone="alerta"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-texto-primario">Continue Estudando</h2>
            <Botao variante="fantasma" tamanho="pequeno">
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Botao>
          </div>

          <div className="space-y-4">
            {cursosEmAndamento.map((curso) => (
              <CursoEmAndamento
                key={curso.id}
                curso={curso}
                progresso={progressosMock[curso.id]}
                ultimaAula="Aula 15: Hooks Avancados"
                tempoRestante={Math.round(curso.duracao * (1 - progressosMock[curso.id] / 100))}
                aoContinuar={() => {}}
              />
            ))}
          </div>
        </div>

        <div>
          <AtividadeRecente atividades={atividadesMock} />
        </div>
      </div>

      <div>
        <GraficoProgresso dados={dadosGraficoMock} meta={2} />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-texto-primario">Recomendados para Voce</h2>
          <Botao variante="fantasma" tamanho="pequeno">
            Explorar mais
            <ArrowRight className="h-4 w-4" />
          </Botao>
        </div>

        <ListaCursos
          cursos={cursosRecomendados}
          aoClicarCurso={() => {}}
          aoSalvarCurso={() => {}}
        />
      </div>
    </div>
  )
}
