import { useState, useCallback } from 'react'

interface RetornoUseModal {
  estaAberto: boolean
  abrir: () => void
  fechar: () => void
  alternar: () => void
}

export function useModal(estadoInicial = false): RetornoUseModal {
  const [estaAberto, setEstaAberto] = useState(estadoInicial)

  const abrir = useCallback(() => setEstaAberto(true), [])
  const fechar = useCallback(() => setEstaAberto(false), [])
  const alternar = useCallback(() => setEstaAberto((anterior) => !anterior), [])

  return { estaAberto, abrir, fechar, alternar }
}
