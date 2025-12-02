import { Clock, Star, Users, Bookmark, BookmarkCheck } from 'lucide-react'
import { Cartao, Distintivo, Avatar, AvatarImagem, AvatarFallback, Progresso, Botao } from '@/componentes/ui'
import { formatarDuracao, cn } from '@/lib/utilitarios'
import type { Curso } from '@/tipos'

interface PropriedadesCartaoCurso {
  curso: Curso
  progresso?: number
  salvo?: boolean
  aoClicar?: () => void
  aoSalvar?: () => void
}

const coresNivel = {
  iniciante: 'sucesso',
  intermediario: 'alerta',
  avancado: 'erro',
} as const

const rotulasNivel = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediario',
  avancado: 'Avancado',
}

export function CartaoCurso({ curso, progresso, salvo, aoClicar, aoSalvar }: PropriedadesCartaoCurso) {
  const desconto = curso.desconto ?? 0
  const temDesconto = desconto > 0
  const precoFinal = temDesconto ? curso.preco * (1 - desconto / 100) : curso.preco

  return (
    <Cartao
      className={cn(
        'overflow-hidden group cursor-pointer hover:border-borda-hover hover:shadow-xl hover:shadow-primaria/5 transition-all duration-300',
        'hover:-translate-y-1'
      )}
      onClick={aoClicar}
    >
      <div className="relative overflow-hidden">
        <img
          src={curso.imagem}
          alt={curso.titulo}
          className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-fundo-card/80 to-transparent" />
        
        <div className="absolute top-3 left-3 flex gap-2">
          <Distintivo variante={coresNivel[curso.nivel]}>
            {rotulasNivel[curso.nivel]}
          </Distintivo>
          {temDesconto && (
            <Distintivo variante="erro">-{desconto}%</Distintivo>
          )}
        </div>

        <Botao
          variante="fantasma"
          tamanho="icone"
          className="absolute top-3 right-3 h-8 w-8 bg-fundo-card/50 backdrop-blur-sm hover:bg-fundo-card"
          onClick={(e) => {
            e.stopPropagation()
            aoSalvar?.()
          }}
        >
          {salvo ? (
            <BookmarkCheck className="h-4 w-4 text-primaria" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </Botao>

        {progresso !== undefined && progresso > 0 && (
          <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
            <div className="flex items-center justify-between text-xs text-texto-primario mb-1">
              <span>Progresso</span>
              <span>{progresso}%</span>
            </div>
            <Progresso value={progresso} className="h-1.5" />
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-texto-primario line-clamp-2 mb-2 group-hover:text-primaria transition-colors">
          {curso.titulo}
        </h3>
        
        <p className="text-sm text-texto-secundario line-clamp-2 mb-3">
          {curso.descricao}
        </p>

        <div className="flex items-center gap-4 text-xs text-texto-terciario mb-3">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{formatarDuracao(curso.duracao)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 text-alerta fill-alerta" />
            <span>{curso.avaliacao.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            <span>{curso.totalAvaliacoes.toLocaleString('pt-BR')}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-borda">
          <div className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarImagem src={curso.instrutor.avatar} alt={curso.instrutor.nome} />
              <AvatarFallback>{curso.instrutor.nome.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-xs text-texto-secundario">{curso.instrutor.nome}</span>
          </div>

          <div className="text-right">
            {temDesconto && (
              <span className="text-xs text-texto-terciario line-through mr-2">
                R$ {curso.preco.toFixed(2)}
              </span>
            )}
            <span className="font-bold text-primaria">
              {precoFinal === 0 ? 'Gratuito' : `R$ ${precoFinal.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>
    </Cartao>
  )
}
