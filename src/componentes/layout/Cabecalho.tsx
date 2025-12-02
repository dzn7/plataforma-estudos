import { Bell, Search, Menu } from 'lucide-react'
import derickFoto from '@/assets/derick.webp'
import { Botao, Entrada, Avatar, AvatarImagem, AvatarFallback, Distintivo } from '@/componentes/ui'
import { cn } from '@/lib/utilitarios'

interface PropriedadesCabecalho {
  termoBusca: string
  aoAlterarBusca: (termo: string) => void
  quantidadeNotificacoes: number
  aoAbrirNotificacoes: () => void
  aoAbrirMenuMobile: () => void
  barraLateralRecolhida: boolean
}

export function Cabecalho({
  termoBusca,
  aoAlterarBusca,
  quantidadeNotificacoes,
  aoAbrirNotificacoes,
  aoAbrirMenuMobile,
  barraLateralRecolhida,
}: PropriedadesCabecalho) {
  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-16 bg-fundo-card/80 backdrop-blur-lg border-b border-borda transition-all duration-300',
        barraLateralRecolhida ? 'left-16' : 'left-64',
        'max-lg:left-0'
      )}
    >
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <Botao
            variante="fantasma"
            tamanho="icone"
            className="lg:hidden"
            onClick={aoAbrirMenuMobile}
          >
            <Menu className="h-5 w-5" />
          </Botao>

          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-texto-terciario" />
            <Entrada
              placeholder="Buscar cursos, aulas..."
              value={termoBusca}
              onChange={(e) => aoAlterarBusca(e.target.value)}
              className="pl-10 w-64 lg:w-80"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Botao
            variante="fantasma"
            tamanho="icone"
            className="sm:hidden"
          >
            <Search className="h-5 w-5" />
          </Botao>

          <div className="relative">
            <Botao
              variante="fantasma"
              tamanho="icone"
              onClick={aoAbrirNotificacoes}
            >
              <Bell className="h-5 w-5" />
            </Botao>
            {quantidadeNotificacoes > 0 && (
              <Distintivo
                variante="erro"
                className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px]"
              >
                {quantidadeNotificacoes > 9 ? '9+' : quantidadeNotificacoes}
              </Distintivo>
            )}
          </div>

          <div className="flex items-center gap-3 ml-2 pl-4 border-l border-borda">
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-texto-primario">Derick</p>
              <p className="text-xs text-texto-terciario">Desenvolvedor</p>
            </div>
            <Avatar className="h-9 w-9 ring-2 ring-borda">
              <AvatarImagem src={derickFoto} alt="Derick" />
              <AvatarFallback>DK</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  )
}
