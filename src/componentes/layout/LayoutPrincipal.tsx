import { useState, type ReactNode } from 'react'
import { BarraLateral } from './BarraLateral'
import { Cabecalho } from './Cabecalho'
import { cn } from '@/lib/utilitarios'
import { useDispositivoMovel } from '@/hooks'

interface PropriedadesLayout {
  children: ReactNode
  paginaAtual: string
  aoNavegar: (pagina: string) => void
}

export function LayoutPrincipal({ children, paginaAtual, aoNavegar }: PropriedadesLayout) {
  const [termoBusca, setTermoBusca] = useState('')
  const [menuMobileAberto, setMenuMobileAberto] = useState(false)
  const ehMobile = useDispositivoMovel()

  const barraLateralRecolhida = false

  return (
    <div className="min-h-screen bg-fundo">
      {!ehMobile && (
        <BarraLateral paginaAtual={paginaAtual} aoNavegar={aoNavegar} />
      )}

      {ehMobile && menuMobileAberto && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setMenuMobileAberto(false)}
          />
          <div className="fixed left-0 top-0 z-50 h-screen w-64 animar-deslizar">
            <BarraLateral paginaAtual={paginaAtual} aoNavegar={(pagina) => {
              aoNavegar(pagina)
              setMenuMobileAberto(false)
            }} />
          </div>
        </>
      )}

      <Cabecalho
        termoBusca={termoBusca}
        aoAlterarBusca={setTermoBusca}
        quantidadeNotificacoes={3}
        aoAbrirNotificacoes={() => {}}
        aoAbrirMenuMobile={() => setMenuMobileAberto(true)}
        barraLateralRecolhida={barraLateralRecolhida}
      />

      <main
        className={cn(
          'pt-16 min-h-screen transition-all duration-300',
          !ehMobile && (barraLateralRecolhida ? 'pl-16' : 'pl-64')
        )}
      >
        <div className="p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
