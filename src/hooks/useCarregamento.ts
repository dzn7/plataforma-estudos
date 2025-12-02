import { useState, useCallback } from 'react'

interface RetornoUseCarregamento<T> {
  dados: T | null
  estaCarregando: boolean
  erro: string | null
  executar: (...args: unknown[]) => Promise<T | null>
  resetar: () => void
}

export function useCarregamento<T>(
  funcaoAsync: (...args: unknown[]) => Promise<T>
): RetornoUseCarregamento<T> {
  const [dados, setDados] = useState<T | null>(null)
  const [estaCarregando, setEstaCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  const executar = useCallback(
    async (...args: unknown[]): Promise<T | null> => {
      setEstaCarregando(true)
      setErro(null)

      try {
        const resultado = await funcaoAsync(...args)
        setDados(resultado)
        return resultado
      } catch (e) {
        const mensagemErro = e instanceof Error ? e.message : 'Ocorreu um erro inesperado'
        setErro(mensagemErro)
        return null
      } finally {
        setEstaCarregando(false)
      }
    },
    [funcaoAsync]
  )

  const resetar = useCallback(() => {
    setDados(null)
    setEstaCarregando(false)
    setErro(null)
  }, [])

  return { dados, estaCarregando, erro, executar, resetar }
}
