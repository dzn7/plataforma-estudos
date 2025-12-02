import { useState, useEffect, useCallback } from 'react'

export function useArmazenamentoLocal<T>(
  chave: string,
  valorInicial: T
): [T, (valor: T | ((anterior: T) => T)) => void, () => void] {
  const [valorArmazenado, setValorArmazenado] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(chave)
      return item ? JSON.parse(item) : valorInicial
    } catch {
      return valorInicial
    }
  })

  const definirValor = useCallback(
    (valor: T | ((anterior: T) => T)) => {
      try {
        const valorParaSalvar = valor instanceof Function ? valor(valorArmazenado) : valor
        setValorArmazenado(valorParaSalvar)
        window.localStorage.setItem(chave, JSON.stringify(valorParaSalvar))
      } catch (erro) {
        console.error('Erro ao salvar no localStorage:', erro)
      }
    },
    [chave, valorArmazenado]
  )

  const removerValor = useCallback(() => {
    try {
      window.localStorage.removeItem(chave)
      setValorArmazenado(valorInicial)
    } catch (erro) {
      console.error('Erro ao remover do localStorage:', erro)
    }
  }, [chave, valorInicial])

  useEffect(() => {
    const manipularMudanca = (evento: StorageEvent) => {
      if (evento.key === chave && evento.newValue) {
        try {
          setValorArmazenado(JSON.parse(evento.newValue))
        } catch {
          setValorArmazenado(valorInicial)
        }
      }
    }

    window.addEventListener('storage', manipularMudanca)
    return () => window.removeEventListener('storage', manipularMudanca)
  }, [chave, valorInicial])

  return [valorArmazenado, definirValor, removerValor]
}
