import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...entradas: ClassValue[]) {
  return twMerge(clsx(entradas))
}

export function formatarData(data: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(data)
}

export function formatarDataRelativa(data: Date): string {
  const agora = new Date()
  const diferenca = agora.getTime() - data.getTime()
  const segundos = Math.floor(diferenca / 1000)
  const minutos = Math.floor(segundos / 60)
  const horas = Math.floor(minutos / 60)
  const dias = Math.floor(horas / 24)

  if (dias > 7) return formatarData(data)
  if (dias > 0) return `${dias} dia${dias > 1 ? 's' : ''} atrás`
  if (horas > 0) return `${horas} hora${horas > 1 ? 's' : ''} atrás`
  if (minutos > 0) return `${minutos} minuto${minutos > 1 ? 's' : ''} atrás`
  return 'agora mesmo'
}

export function formatarDuracao(minutos: number): string {
  const horas = Math.floor(minutos / 60)
  const mins = minutos % 60
  if (horas === 0) return `${mins}min`
  if (mins === 0) return `${horas}h`
  return `${horas}h ${mins}min`
}

export function calcularPorcentagem(valor: number, total: number): number {
  if (total === 0) return 0
  return Math.round((valor / total) * 100)
}

export function gerarId(): string {
  return Math.random().toString(36).substring(2, 11)
}

export function truncarTexto(texto: string, limite: number): string {
  if (texto.length <= limite) return texto
  return texto.substring(0, limite).trim() + '...'
}

export function debounce<T extends unknown[]>(
  funcao: (...args: T) => void,
  atraso: number
): (...args: T) => void {
  let temporizador: ReturnType<typeof setTimeout>
  return (...args: T) => {
    clearTimeout(temporizador)
    temporizador = setTimeout(() => funcao(...args), atraso)
  }
}
