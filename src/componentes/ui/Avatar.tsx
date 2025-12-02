import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import * as AvatarPrimitivo from '@radix-ui/react-avatar'
import { cn } from '@/lib/utilitarios'

const Avatar = forwardRef<
  ElementRef<typeof AvatarPrimitivo.Root>,
  ComponentPropsWithoutRef<typeof AvatarPrimitivo.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitivo.Root
    ref={ref}
    className={cn(
      'relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full',
      className
    )}
    {...props}
  />
))
Avatar.displayName = AvatarPrimitivo.Root.displayName

const AvatarImagem = forwardRef<
  ElementRef<typeof AvatarPrimitivo.Image>,
  ComponentPropsWithoutRef<typeof AvatarPrimitivo.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitivo.Image
    ref={ref}
    className={cn('aspect-square h-full w-full object-cover', className)}
    {...props}
  />
))
AvatarImagem.displayName = AvatarPrimitivo.Image.displayName

const AvatarFallback = forwardRef<
  ElementRef<typeof AvatarPrimitivo.Fallback>,
  ComponentPropsWithoutRef<typeof AvatarPrimitivo.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitivo.Fallback
    ref={ref}
    className={cn(
      'flex h-full w-full items-center justify-center rounded-full bg-fundo-elevado text-texto-secundario text-sm font-medium',
      className
    )}
    {...props}
  />
))
AvatarFallback.displayName = AvatarPrimitivo.Fallback.displayName

export { Avatar, AvatarImagem, AvatarFallback }
