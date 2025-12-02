import { cn } from '@/lib/utilitarios'

interface PropriedadesEsqueleto extends React.HTMLAttributes<HTMLDivElement> {}

function Esqueleto({ className, ...props }: PropriedadesEsqueleto) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-fundo-elevado', className)}
      {...props}
    />
  )
}

function EsqueletoCurso() {
  return (
    <div className="rounded-xl border border-borda bg-fundo-card overflow-hidden">
      <Esqueleto className="h-40 w-full rounded-none" />
      <div className="p-4 space-y-3">
        <Esqueleto className="h-4 w-3/4" />
        <Esqueleto className="h-3 w-full" />
        <Esqueleto className="h-3 w-2/3" />
        <div className="flex items-center gap-2 pt-2">
          <Esqueleto className="h-8 w-8 rounded-full" />
          <Esqueleto className="h-3 w-24" />
        </div>
      </div>
    </div>
  )
}

function EsqueletoTexto({ linhas = 3 }: { linhas?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: linhas }).map((_, indice) => (
        <Esqueleto
          key={indice}
          className="h-4"
          style={{ width: `${Math.random() * 40 + 60}%` }}
        />
      ))}
    </div>
  )
}

export { Esqueleto, EsqueletoCurso, EsqueletoTexto }
