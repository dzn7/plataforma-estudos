import { CheckCircle2, PlayCircle, Award, BookOpen } from 'lucide-react'
import { Cartao, CartaoCabecalho, CartaoTitulo, CartaoConteudo, AreaRolagem } from '@/componentes/ui'
import { formatarDataRelativa } from '@/lib/utilitarios'
import { cn } from '@/lib/utilitarios'

interface Atividade {
  id: string
  tipo: 'aula_concluida' | 'curso_iniciado' | 'certificado' | 'aula_assistida'
  titulo: string
  descricao: string
  data: Date
}

interface PropriedadesAtividadeRecente {
  atividades: Atividade[]
}

const iconesAtividade = {
  aula_concluida: CheckCircle2,
  curso_iniciado: BookOpen,
  certificado: Award,
  aula_assistida: PlayCircle,
}

const coresAtividade = {
  aula_concluida: 'text-sucesso bg-sucesso-suave',
  curso_iniciado: 'text-info bg-info-suave',
  certificado: 'text-alerta bg-alerta-suave',
  aula_assistida: 'text-primaria bg-primaria-suave',
}

export function AtividadeRecente({ atividades }: PropriedadesAtividadeRecente) {
  if (atividades.length === 0) {
    return (
      <Cartao>
        <CartaoCabecalho>
          <CartaoTitulo>Atividade Recente</CartaoTitulo>
        </CartaoCabecalho>
        <CartaoConteudo>
          <div className="text-center py-8">
            <p className="text-texto-secundario">Nenhuma atividade recente</p>
          </div>
        </CartaoConteudo>
      </Cartao>
    )
  }

  return (
    <Cartao>
      <CartaoCabecalho>
        <CartaoTitulo>Atividade Recente</CartaoTitulo>
      </CartaoCabecalho>
      <CartaoConteudo>
        <AreaRolagem className="h-[300px] pr-4">
          <div className="space-y-4">
            {atividades.map((atividade, indice) => {
              const Icone = iconesAtividade[atividade.tipo]
              return (
                <div
                  key={atividade.id}
                  className={cn(
                    'flex gap-3 animar-aparecer',
                    indice > 0 && 'pt-4 border-t border-borda'
                  )}
                  style={{ animationDelay: `${indice * 50}ms` }}
                >
                  <div className={cn('p-2 rounded-lg shrink-0', coresAtividade[atividade.tipo])}>
                    <Icone className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-texto-primario truncate">
                      {atividade.titulo}
                    </p>
                    <p className="text-xs text-texto-secundario truncate">
                      {atividade.descricao}
                    </p>
                    <p className="text-xs text-texto-terciario mt-1">
                      {formatarDataRelativa(atividade.data)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </AreaRolagem>
      </CartaoConteudo>
    </Cartao>
  )
}
