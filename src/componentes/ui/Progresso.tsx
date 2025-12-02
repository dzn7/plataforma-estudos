import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import * as ProgressoPrimitivo from '@radix-ui/react-progress'
import { cn } from '@/lib/utilitarios'

interface PropriedadesProgresso extends ComponentPropsWithoutRef<typeof ProgressoPrimitivo.Root> {
  indicadorClassName?: string
}

const Progresso = forwardRef<
  ElementRef<typeof ProgressoPrimitivo.Root>,
  PropriedadesProgresso
>(({ className, value, indicadorClassName, ...props }, ref) => (
  <ProgressoPrimitivo.Root
    ref={ref}
    className={cn(
      'relative h-2 w-full overflow-hidden rounded-full bg-fundo-elevado',
      className
    )}
    {...props}
  >
    <ProgressoPrimitivo.Indicator
      className={cn(
        'h-full w-full flex-1 bg-primaria transition-all duration-500 ease-out',
        indicadorClassName
      )}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressoPrimitivo.Root>
))
Progresso.displayName = ProgressoPrimitivo.Root.displayName

export { Progresso }
