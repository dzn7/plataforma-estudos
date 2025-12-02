import { useState, useEffect } from 'react'

export function useMediaQuery(query: string): boolean {
  const [corresponde, setCorresponde] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches
    }
    return false
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(query)
    const manipulador = (evento: MediaQueryListEvent) => {
      setCorresponde(evento.matches)
    }

    setCorresponde(mediaQuery.matches)
    mediaQuery.addEventListener('change', manipulador)

    return () => mediaQuery.removeEventListener('change', manipulador)
  }, [query])

  return corresponde
}

export function useDispositivoMovel(): boolean {
  return useMediaQuery('(max-width: 768px)')
}

export function useTablet(): boolean {
  return useMediaQuery('(min-width: 769px) and (max-width: 1024px)')
}

export function useDesktop(): boolean {
  return useMediaQuery('(min-width: 1025px)')
}
