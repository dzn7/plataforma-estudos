import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utilitarios'

const Cartao = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-xl border border-borda bg-fundo-card shadow-lg transition-all duration-200',
        className
      )}
      {...props}
    />
  )
)
Cartao.displayName = 'Cartao'

const CartaoCabecalho = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
  )
)
CartaoCabecalho.displayName = 'CartaoCabecalho'

const CartaoTitulo = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn('text-lg font-semibold leading-none tracking-tight text-texto-primario', className)}
      {...props}
    />
  )
)
CartaoTitulo.displayName = 'CartaoTitulo'

const CartaoDescricao = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-sm text-texto-secundario', className)} {...props} />
  )
)
CartaoDescricao.displayName = 'CartaoDescricao'

const CartaoConteudo = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
  )
)
CartaoConteudo.displayName = 'CartaoConteudo'

const CartaoRodape = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />
  )
)
CartaoRodape.displayName = 'CartaoRodape'

export { Cartao, CartaoCabecalho, CartaoTitulo, CartaoDescricao, CartaoConteudo, CartaoRodape }
