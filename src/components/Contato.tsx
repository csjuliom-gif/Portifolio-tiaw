import type { Rede } from '../tipos'

type ContatoProps = {
  email: string
  redes: Rede[]
}

export function Contato({ email, redes }: ContatoProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <p className="rounded-full bg-cruzeiro px-6 py-3 text-center font-bold text-white">{email}</p>
      {redes.map((rede) => (
        <a
          key={rede.id}
          href={rede.url}
          className="rounded-full border border-cruzeiro px-6 py-3 text-center font-bold text-cruzeiro transition hover:bg-cruzeiro hover:text-white active:scale-95"
        >
          {rede.nome}
        </a>
      ))}
    </div>
  )
}
