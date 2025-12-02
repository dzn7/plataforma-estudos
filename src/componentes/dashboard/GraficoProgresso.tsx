import { Cartao, CartaoCabecalho, CartaoTitulo, CartaoConteudo } from '@/componentes/ui'
import { cn } from '@/lib/utilitarios'

interface DadosSemana {
  dia: string
  horas: number
}

interface PropriedadesGraficoProgresso {
  dados: DadosSemana[]
  meta: number
}

export function GraficoProgresso({ dados, meta }: PropriedadesGraficoProgresso) {
  const maxHoras = Math.max(...dados.map((d) => d.horas), meta)

  return (
    <Cartao>
      <CartaoCabecalho>
        <div className="flex items-center justify-between">
          <CartaoTitulo>Horas de Estudo</CartaoTitulo>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-primaria" />
              <span className="text-texto-secundario">Estudado</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-borda" />
              <span className="text-texto-secundario">Meta ({meta}h)</span>
            </div>
          </div>
        </div>
      </CartaoCabecalho>
      <CartaoConteudo>
        <div className="flex items-end justify-between gap-2 h-40">
          {dados.map((item, indice) => {
            const alturaPercentual = (item.horas / maxHoras) * 100
            const alturaMetaPercentual = (meta / maxHoras) * 100
            const atingiuMeta = item.horas >= meta

            return (
              <div
                key={item.dia}
                className="flex-1 flex flex-col items-center gap-2 animar-aparecer"
                style={{ animationDelay: `${indice * 50}ms` }}
              >
                <div className="relative w-full h-32 flex items-end justify-center">
                  <div
                    className="absolute w-full border-t border-dashed border-borda"
                    style={{ bottom: `${alturaMetaPercentual}%` }}
                  />
                  <div
                    className={cn(
                      'w-full max-w-8 rounded-t-md transition-all duration-500',
                      atingiuMeta ? 'bg-sucesso' : 'bg-primaria'
                    )}
                    style={{ height: `${alturaPercentual}%` }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium text-texto-primario">{item.horas}h</p>
                  <p className="text-xs text-texto-terciario">{item.dia}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CartaoConteudo>
    </Cartao>
  )
}
