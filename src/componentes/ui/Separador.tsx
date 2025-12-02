import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import * as SeparadorPrimitivo from '@radix-ui/react-separator'
import { cn } from '@/lib/utilitarios'

const Separador = forwardRef<
  ElementRef<typeof SeparadorPrimitivo.Root>,
  ComponentPropsWithoutRef<typeof SeparadorPrimitivo.Root>
>(({ className, orientation = 'horizontal', decorative = true, ...props }, ref) => (
  <SeparadorPrimitivo.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn(
      'shrink-0 bg-borda',
      orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]',
      className
    )}
    {...props}
  />
))
Separador.displayName = SeparadorPrimitivo.Root.displayName

export { Separador }
