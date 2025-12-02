import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import * as AreaRolagemPrimitivo from '@radix-ui/react-scroll-area'
import { cn } from '@/lib/utilitarios'

const AreaRolagem = forwardRef<
  ElementRef<typeof AreaRolagemPrimitivo.Root>,
  ComponentPropsWithoutRef<typeof AreaRolagemPrimitivo.Root>
>(({ className, children, ...props }, ref) => (
  <AreaRolagemPrimitivo.Root
    ref={ref}
    className={cn('relative overflow-hidden', className)}
    {...props}
  >
    <AreaRolagemPrimitivo.Viewport className="h-full w-full rounded-[inherit]">
      {children}
    </AreaRolagemPrimitivo.Viewport>
    <BarraRolagem />
    <AreaRolagemPrimitivo.Corner />
  </AreaRolagemPrimitivo.Root>
))
AreaRolagem.displayName = AreaRolagemPrimitivo.Root.displayName

const BarraRolagem = forwardRef<
  ElementRef<typeof AreaRolagemPrimitivo.ScrollAreaScrollbar>,
  ComponentPropsWithoutRef<typeof AreaRolagemPrimitivo.ScrollAreaScrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
  <AreaRolagemPrimitivo.ScrollAreaScrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      'flex touch-none select-none transition-colors',
      orientation === 'vertical' && 'h-full w-2.5 border-l border-l-transparent p-[1px]',
      orientation === 'horizontal' && 'h-2.5 flex-col border-t border-t-transparent p-[1px]',
      className
    )}
    {...props}
  >
    <AreaRolagemPrimitivo.ScrollAreaThumb className="relative flex-1 rounded-full bg-borda hover:bg-borda-hover transition-colors" />
  </AreaRolagemPrimitivo.ScrollAreaScrollbar>
))
BarraRolagem.displayName = AreaRolagemPrimitivo.ScrollAreaScrollbar.displayName

export { AreaRolagem, BarraRolagem }
