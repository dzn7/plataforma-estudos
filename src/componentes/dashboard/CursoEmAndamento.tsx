import { Play, Clock } from 'lucide-react'
import { Cartao, Progresso, Botao, Avatar, AvatarImagem, AvatarFallback } from '@/componentes/ui'
import { formatarDuracao } from '@/lib/utilitarios'
import type { Curso } from '@/tipos'

interface PropriedadesCursoEmAndamento {
  curso: Curso
  progresso: number
  ultimaAula: string
  tempoRestante: number
  aoContinuar: () => void
}

export function CursoEmAndamento({
  curso,
  progresso,
  ultimaAula,
  tempoRestante,
  aoContinuar,
}: PropriedadesCursoEmAndamento) {
  return (
    <Cartao className="overflow-hidden hover:border-borda-hover transition-colors">
      <div className="flex flex-col sm:flex-row">
        <div className="relative sm:w-48 h-32 sm:h-auto shrink-0">
          <img
            src={curso.imagem}
            alt={curso.titulo}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-fundo-card/80 hidden sm:block" />
        </div>

        <div className="flex-1 p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-texto-primario truncate mb-1">
                {curso.titulo}
              </h3>
              <div className="flex items-center gap-2 mb-3">
                <Avatar className="h-5 w-5">
                  <AvatarImagem src={curso.instrutor.avatar} alt={curso.instrutor.nome} />
                  <AvatarFallback className="text-[10px]">
                    {curso.instrutor.nome.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs text-texto-secundario">{curso.instrutor.nome}</span>
              </div>
            </div>

            <Botao tamanho="pequeno" onClick={aoContinuar} className="shrink-0">
              <Play className="h-3.5 w-3.5" />
              Continuar
            </Botao>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-texto-secundario truncate max-w-[200px]">
                {ultimaAula}
              </span>
              <span className="text-texto-primario font-medium">{progresso}%</span>
            </div>
            <Progresso value={progresso} />
            <div className="flex items-center gap-1 text-xs text-texto-terciario">
              <Clock className="h-3 w-3" />
              <span>{formatarDuracao(tempoRestante)} restantes</span>
            </div>
          </div>
        </div>
      </div>
    </Cartao>
  )
}
