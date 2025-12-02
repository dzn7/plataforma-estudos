import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import * as TooltipPrimitivo from '@radix-ui/react-tooltip'
import { cn } from '@/lib/utilitarios'

const ProvedorTooltip = TooltipPrimitivo.Provider

const Tooltip = TooltipPrimitivo.Root

const GatilhoTooltip = TooltipPrimitivo.Trigger

const ConteudoTooltip = forwardRef<
  ElementRef<typeof TooltipPrimitivo.Content>,
  ComponentPropsWithoutRef<typeof TooltipPrimitivo.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitivo.Portal>
    <TooltipPrimitivo.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        'z-50 overflow-hidden rounded-lg bg-fundo-elevado px-3 py-1.5 text-xs text-texto-primario border border-borda shadow-lg',
        'animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
        'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        className
      )}
      {...props}
    />
  </TooltipPrimitivo.Portal>
))
ConteudoTooltip.displayName = TooltipPrimitivo.Content.displayName

export { Tooltip, GatilhoTooltip, ConteudoTooltip, ProvedorTooltip }
