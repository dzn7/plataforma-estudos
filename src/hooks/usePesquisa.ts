import { useState, useMemo, useCallback } from 'react'
import { debounce } from '@/lib/utilitarios'

interface RetornoUsePesquisa<T> {
  termoPesquisa: string
  definirTermoPesquisa: (termo: string) => void
  resultados: T[]
  estaPesquisando: boolean
  limparPesquisa: () => void
}

export function usePesquisa<T>(
  itens: T[],
  camposBusca: (keyof T)[],
  atrasoDebounce = 300
): RetornoUsePesquisa<T> {
  const [termoPesquisa, setTermoPesquisa] = useState('')
  const [termoDebounced, setTermoDebounced] = useState('')
  const [estaPesquisando, setEstaPesquisando] = useState(false)

  const atualizarTermoDebounced = useMemo(
    () =>
      debounce((termo: string) => {
        setTermoDebounced(termo)
        setEstaPesquisando(false)
      }, atrasoDebounce),
    [atrasoDebounce]
  )

  const definirTermoPesquisa = useCallback(
    (termo: string) => {
      setTermoPesquisa(termo)
      setEstaPesquisando(true)
      atualizarTermoDebounced(termo)
    },
    [atualizarTermoDebounced]
  )

  const limparPesquisa = useCallback(() => {
    setTermoPesquisa('')
    setTermoDebounced('')
    setEstaPesquisando(false)
  }, [])

  const resultados = useMemo(() => {
    if (!termoDebounced.trim()) return itens

    const termoNormalizado = termoDebounced.toLowerCase().trim()

    return itens.filter((item) =>
      camposBusca.some((campo) => {
        const valor = item[campo]
        if (typeof valor === 'string') {
          return valor.toLowerCase().includes(termoNormalizado)
        }
        if (Array.isArray(valor)) {
          return valor.some(
            (v) => typeof v === 'string' && v.toLowerCase().includes(termoNormalizado)
          )
        }
        return false
      })
    )
  }, [itens, camposBusca, termoDebounced])

  return {
    termoPesquisa,
    definirTermoPesquisa,
    resultados,
    estaPesquisando,
    limparPesquisa,
  }
}
