import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utilitarios'

const variantesBotao = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaria focus-visible:ring-offset-2 focus-visible:ring-offset-fundo disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variante: {
        primario: 'bg-primaria text-white hover:bg-primaria-hover shadow-lg shadow-primaria/20',
        secundario: 'bg-fundo-elevado text-texto-primario border border-borda hover:border-borda-hover hover:bg-fundo-card',
        fantasma: 'text-texto-secundario hover:text-texto-primario hover:bg-fundo-elevado',
        destrutivo: 'bg-erro text-white hover:bg-erro/90',
        link: 'text-primaria underline-offset-4 hover:underline',
        sucesso: 'bg-sucesso text-white hover:bg-sucesso/90',
      },
      tamanho: {
        pequeno: 'h-8 px-3 text-xs',
        medio: 'h-10 px-4',
        grande: 'h-12 px-6 text-base',
        icone: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variante: 'primario',
      tamanho: 'medio',
    },
  }
)

export interface PropriedadesBotao
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof variantesBotao> {
  comoFilho?: boolean
}

const Botao = forwardRef<HTMLButtonElement, PropriedadesBotao>(
  ({ className, variante, tamanho, comoFilho = false, ...props }, ref) => {
    const Componente = comoFilho ? Slot : 'button'
    return (
      <Componente
        className={cn(variantesBotao({ variante, tamanho, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)

Botao.displayName = 'Botao'

export { Botao, variantesBotao }
