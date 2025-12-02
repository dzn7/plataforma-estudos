import { type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utilitarios'

const variantesDistintivo = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variante: {
        padrao: 'bg-fundo-elevado text-texto-secundario border border-borda',
        primario: 'bg-primaria-suave text-primaria border border-primaria/30',
        sucesso: 'bg-sucesso-suave text-sucesso border border-sucesso/30',
        alerta: 'bg-alerta-suave text-alerta border border-alerta/30',
        erro: 'bg-erro-suave text-erro border border-erro/30',
        info: 'bg-info-suave text-info border border-info/30',
      },
    },
    defaultVariants: {
      variante: 'padrao',
    },
  }
)

export interface PropriedadesDistintivo
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof variantesDistintivo> {}

function Distintivo({ className, variante, ...props }: PropriedadesDistintivo) {
  return <div className={cn(variantesDistintivo({ variante }), className)} {...props} />
}

export { Distintivo, variantesDistintivo }
