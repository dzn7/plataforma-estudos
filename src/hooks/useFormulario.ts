import { useState, useCallback, type ChangeEvent, type FormEvent } from 'react'

interface ConfiguracaoValidacao<T> {
  validadores?: Partial<Record<keyof T, (valor: unknown) => string | null>>
  aoSubmeter?: (dados: T) => void | Promise<void>
}

interface RetornoUseFormulario<T> {
  valores: T
  erros: Partial<Record<keyof T, string>>
  estaEnviando: boolean
  alterarCampo: (evento: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  definirCampo: <K extends keyof T>(campo: K, valor: T[K]) => void
  validar: () => boolean
  submeter: (evento: FormEvent) => Promise<void>
  resetar: () => void
  definirErro: (campo: keyof T, mensagem: string) => void
  limparErro: (campo: keyof T) => void
}

export function useFormulario<T extends Record<string, unknown>>(
  valoresIniciais: T,
  configuracao?: ConfiguracaoValidacao<T>
): RetornoUseFormulario<T> {
  const [valores, setValores] = useState<T>(valoresIniciais)
  const [erros, setErros] = useState<Partial<Record<keyof T, string>>>({})
  const [estaEnviando, setEstaEnviando] = useState(false)

  const alterarCampo = useCallback(
    (evento: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value, type } = evento.target
      const valorFinal = type === 'checkbox' ? (evento.target as HTMLInputElement).checked : value

      setValores((anterior) => ({ ...anterior, [name]: valorFinal }))
      setErros((anterior) => ({ ...anterior, [name]: undefined }))
    },
    []
  )

  const definirCampo = useCallback(<K extends keyof T>(campo: K, valor: T[K]) => {
    setValores((anterior) => ({ ...anterior, [campo]: valor }))
    setErros((anterior) => ({ ...anterior, [campo]: undefined }))
  }, [])

  const definirErro = useCallback((campo: keyof T, mensagem: string) => {
    setErros((anterior) => ({ ...anterior, [campo]: mensagem }))
  }, [])

  const limparErro = useCallback((campo: keyof T) => {
    setErros((anterior) => ({ ...anterior, [campo]: undefined }))
  }, [])

  const validar = useCallback(() => {
    if (!configuracao?.validadores) return true

    const novosErros: Partial<Record<keyof T, string>> = {}
    let valido = true

    for (const [campo, validador] of Object.entries(configuracao.validadores)) {
      if (validador) {
        const erro = validador(valores[campo as keyof T])
        if (erro) {
          novosErros[campo as keyof T] = erro
          valido = false
        }
      }
    }

    setErros(novosErros)
    return valido
  }, [valores, configuracao?.validadores])

  const submeter = useCallback(
    async (evento: FormEvent) => {
      evento.preventDefault()

      if (!validar()) return

      setEstaEnviando(true)
      try {
        await configuracao?.aoSubmeter?.(valores)
      } finally {
        setEstaEnviando(false)
      }
    },
    [valores, validar, configuracao]
  )

  const resetar = useCallback(() => {
    setValores(valoresIniciais)
    setErros({})
    setEstaEnviando(false)
  }, [valoresIniciais])

  return {
    valores,
    erros,
    estaEnviando,
    alterarCampo,
    definirCampo,
    validar,
    submeter,
    resetar,
    definirErro,
    limparErro,
  }
}
