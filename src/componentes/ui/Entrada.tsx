import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utilitarios'

export interface PropriedadesEntrada extends InputHTMLAttributes<HTMLInputElement> {
  erro?: string
}

const Entrada = forwardRef<HTMLInputElement, PropriedadesEntrada>(
  ({ className, type, erro, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            'flex h-10 w-full rounded-lg border bg-fundo-card px-3 py-2 text-sm text-texto-primario placeholder:text-texto-terciario transition-colors duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaria focus-visible:ring-offset-2 focus-visible:ring-offset-fundo',
            'disabled:cursor-not-allowed disabled:opacity-50',
            erro ? 'border-erro' : 'border-borda hover:border-borda-hover',
            className
          )}
          ref={ref}
          {...props}
        />
        {erro && <p className="mt-1.5 text-xs text-erro">{erro}</p>}
      </div>
    )
  }
)

Entrada.displayName = 'Entrada'

export { Entrada }
