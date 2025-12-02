import { useState } from 'react'
import { LayoutPrincipal } from '@/componentes/layout'
import {
  PaginaInicio,
  PaginaExplorar,
  PaginaMeusCursos,
  PaginaProgresso,
  PaginaCertificados,
} from '@/paginas'

function App() {
  const [paginaAtual, setPaginaAtual] = useState('#inicio')

  const renderizarPagina = () => {
    switch (paginaAtual) {
      case '#inicio':
        return <PaginaInicio />
      case '#explorar':
        return <PaginaExplorar />
      case '#cursos':
        return <PaginaMeusCursos />
      case '#progresso':
        return <PaginaProgresso />
      case '#certificados':
        return <PaginaCertificados />
      case '#salvos':
        return <PaginaMeusCursos />
      default:
        return <PaginaInicio />
    }
  }

  return (
    <LayoutPrincipal paginaAtual={paginaAtual} aoNavegar={setPaginaAtual}>
      {renderizarPagina()}
    </LayoutPrincipal>
  )
}

export default App
