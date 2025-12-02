import { type LucideIcon } from 'lucide-react'
import { Cartao } from '@/componentes/ui'
import { cn } from '@/lib/utilitarios'

interface PropriedadesCartaoEstatistica {
  titulo: string
  valor: string | number
  descricao?: string
  icone: LucideIcon
  tendencia?: {
    valor: number
    positiva: boolean
  }
  corIcone?: 'primaria' | 'sucesso' | 'alerta' | 'erro' | 'info'
}

const coresIcone = {
  primaria: 'bg-primaria-suave text-primaria',
  sucesso: 'bg-sucesso-suave text-sucesso',
  alerta: 'bg-alerta-suave text-alerta',
  erro: 'bg-erro-suave text-erro',
  info: 'bg-info-suave text-info',
}

export function CartaoEstatistica({
  titulo,
  valor,
  descricao,
  icone: Icone,
  tendencia,
  corIcone = 'primaria',
}: PropriedadesCartaoEstatistica) {
  return (
    <Cartao className="p-5 hover:border-borda-hover transition-colors">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-texto-secundario">{titulo}</p>
          <p className="text-2xl font-bold text-texto-primario">{valor}</p>
          {descricao && (
            <p className="text-xs text-texto-terciario">{descricao}</p>
          )}
          {tendencia && (
            <div className="flex items-center gap-1 mt-1">
              <span
                className={cn(
                  'text-xs font-medium',
                  tendencia.positiva ? 'text-sucesso' : 'text-erro'
                )}
              >
                {tendencia.positiva ? '+' : ''}{tendencia.valor}%
              </span>
              <span className="text-xs text-texto-terciario">vs mes anterior</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', coresIcone[corIcone])}>
          <Icone className="h-5 w-5" />
        </div>
      </div>
    </Cartao>
  )
}
