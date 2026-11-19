import type { Rede } from '../tipos'

type CabecalhoProps = {
  nome: string
  curso: string
  periodo: number
  avatarUrl?: string
  redes: Rede[]
}

export function Cabecalho({ nome, curso, periodo, avatarUrl, redes }: CabecalhoProps) {
  return (
    <header className="bg-cruzeiro text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-16 sm:flex-row">
        <img
          src={avatarUrl ?? 'https://placehold.co/160'}
          alt={`Foto de ${nome}`}
          className="size-40 rounded-full border-4 border-white shadow-xl"
        />
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-200">Portfólio</p>
          <h1 className="mt-1 text-4xl font-bold">{nome}</h1>
          <p className="mt-2 text-lg text-blue-100">
            {curso} · {periodo}º período
          </p>
          <nav className="mt-6 flex justify-center gap-3 sm:justify-start">
            {redes.map((rede) => (
              <a
                key={rede.id}
                href={rede.url}
                className="rounded-full border border-white px-5 py-2 text-sm font-bold transition hover:bg-white hover:text-cruzeiro"
              >
                {rede.nome}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
