import { useState } from 'react'
import {
  BookOpen,
  GraduationCap,
  Home,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Bookmark,
  HelpCircle,
} from 'lucide-react'
import { cn } from '@/lib/utilitarios'
import { Botao } from '@/componentes/ui'
import { Tooltip, GatilhoTooltip, ConteudoTooltip, ProvedorTooltip } from '@/componentes/ui'

interface ItemMenu {
  icone: React.ElementType
  rotulo: string
  href: string
  ativo?: boolean
}

const itensMenuPrincipal: ItemMenu[] = [
  { icone: Home, rotulo: 'Inicio', href: '#inicio', ativo: true },
  { icone: BookOpen, rotulo: 'Meus Cursos', href: '#cursos' },
  { icone: GraduationCap, rotulo: 'Explorar', href: '#explorar' },
  { icone: BarChart3, rotulo: 'Progresso', href: '#progresso' },
  { icone: Bookmark, rotulo: 'Salvos', href: '#salvos' },
  { icone: Award, rotulo: 'Certificados', href: '#certificados' },
]

const itensMenuSecundario: ItemMenu[] = [
  { icone: Settings, rotulo: 'Configuracoes', href: '#configuracoes' },
  { icone: HelpCircle, rotulo: 'Ajuda', href: '#ajuda' },
]

interface PropriedadesBarraLateral {
  paginaAtual: string
  aoNavegar: (pagina: string) => void
}

export function BarraLateral({ paginaAtual, aoNavegar }: PropriedadesBarraLateral) {
  const [recolhida, setRecolhida] = useState(false)

  const renderizarItem = (item: ItemMenu) => {
    const Icone = item.icone
    const estaAtivo = paginaAtual === item.href

    const botao = (
      <Botao
        variante="fantasma"
        className={cn(
          'w-full justify-start gap-3 h-11',
          recolhida && 'justify-center px-0',
          estaAtivo && 'bg-primaria-suave text-primaria hover:bg-primaria-suave hover:text-primaria'
        )}
        onClick={() => aoNavegar(item.href)}
      >
        <Icone className="h-5 w-5 shrink-0" />
        {!recolhida && <span>{item.rotulo}</span>}
      </Botao>
    )

    if (recolhida) {
      return (
        <Tooltip key={item.href}>
          <GatilhoTooltip asChild>{botao}</GatilhoTooltip>
          <ConteudoTooltip side="right">{item.rotulo}</ConteudoTooltip>
        </Tooltip>
      )
    }

    return <div key={item.href}>{botao}</div>
  }

  return (
    <ProvedorTooltip delayDuration={0}>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen bg-fundo-card border-r border-borda transition-all duration-300 flex flex-col',
          recolhida ? 'w-16' : 'w-64'
        )}
      >
        <div className={cn('flex items-center h-16 px-4 border-b border-borda', recolhida && 'justify-center px-2')}>
          {!recolhida && (
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primaria flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg text-texto-primario">EduPlatform</span>
            </div>
          )}
          {recolhida && (
            <div className="h-8 w-8 rounded-lg bg-primaria flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {itensMenuPrincipal.map(renderizarItem)}
        </nav>

        <div className="p-3 space-y-1 border-t border-borda">
          {itensMenuSecundario.map(renderizarItem)}
        </div>

        <div className="p-3 border-t border-borda">
          <Botao
            variante="fantasma"
            tamanho="icone"
            className="w-full"
            onClick={() => setRecolhida(!recolhida)}
          >
            {recolhida ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Botao>
        </div>
      </aside>
    </ProvedorTooltip>
  )
}
