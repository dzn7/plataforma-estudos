import { Download, ExternalLink, Award } from 'lucide-react'
import { Cartao, Botao, Distintivo } from '@/componentes'
import { formatarData } from '@/lib/utilitarios'

interface Certificado {
  id: string
  cursoTitulo: string
  cursoImagem: string
  dataEmissao: Date
  codigo: string
  instrutor: string
}

const certificadosMock: Certificado[] = [
  {
    id: '1',
    cursoTitulo: 'UI/UX Design Completo',
    cursoImagem: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
    dataEmissao: new Date('2024-10-15'),
    codigo: 'CERT-2024-UX-7842',
    instrutor: 'Julia Santos',
  },
  {
    id: '2',
    cursoTitulo: 'JavaScript Moderno',
    cursoImagem: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop',
    dataEmissao: new Date('2024-09-20'),
    codigo: 'CERT-2024-JS-5631',
    instrutor: 'Carlos Mendes',
  },
  {
    id: '3',
    cursoTitulo: 'Git e GitHub Essencial',
    cursoImagem: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=300&fit=crop',
    dataEmissao: new Date('2024-08-10'),
    codigo: 'CERT-2024-GIT-3219',
    instrutor: 'Roberto Lima',
  },
  {
    id: '4',
    cursoTitulo: 'HTML e CSS Avancado',
    cursoImagem: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=400&h=300&fit=crop',
    dataEmissao: new Date('2024-07-05'),
    codigo: 'CERT-2024-CSS-1847',
    instrutor: 'Ana Beatriz',
  },
]

export function PaginaCertificados() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-texto-primario mb-1">
          Meus Certificados
        </h1>
        <p className="text-texto-secundario">
          Seus certificados de conclusao de cursos.
        </p>
      </div>

      <div className="flex items-center gap-4 p-4 rounded-xl bg-primaria-suave border border-primaria/30">
        <div className="p-3 rounded-xl bg-primaria/20">
          <Award className="h-6 w-6 text-primaria" />
        </div>
        <div>
          <p className="font-medium text-texto-primario">
            Voce possui {certificadosMock.length} certificados
          </p>
          <p className="text-sm text-texto-secundario">
            Continue estudando para conquistar mais certificados!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certificadosMock.map((certificado) => (
          <Cartao
            key={certificado.id}
            className="overflow-hidden hover:border-borda-hover transition-colors"
          >
            <div className="flex">
              <div className="relative w-32 shrink-0">
                <img
                  src={certificado.cursoImagem}
                  alt={certificado.cursoTitulo}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-fundo-card" />
              </div>

              <div className="flex-1 p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-texto-primario line-clamp-2">
                    {certificado.cursoTitulo}
                  </h3>
                  <Distintivo variante="sucesso" className="shrink-0">
                    Concluido
                  </Distintivo>
                </div>

                <p className="text-xs text-texto-secundario mb-1">
                  Instrutor: {certificado.instrutor}
                </p>
                <p className="text-xs text-texto-terciario mb-3">
                  Emitido em {formatarData(certificado.dataEmissao)}
                </p>

                <div className="flex items-center gap-2 mb-3">
                  <code className="text-xs bg-fundo-elevado px-2 py-1 rounded text-texto-secundario">
                    {certificado.codigo}
                  </code>
                </div>

                <div className="flex gap-2">
                  <Botao variante="secundario" tamanho="pequeno" className="flex-1">
                    <Download className="h-3.5 w-3.5" />
                    Baixar
                  </Botao>
                  <Botao variante="fantasma" tamanho="pequeno">
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Botao>
                </div>
              </div>
            </div>
          </Cartao>
        ))}
      </div>

      {certificadosMock.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-24 w-24 rounded-full bg-fundo-elevado flex items-center justify-center mb-4">
            <Award className="h-12 w-12 text-texto-terciario" />
          </div>
          <h3 className="text-lg font-medium text-texto-primario mb-2">
            Nenhum certificado ainda
          </h3>
          <p className="text-texto-secundario max-w-sm">
            Complete seus cursos para receber certificados de conclusao.
          </p>
        </div>
      )}
    </div>
  )
}
