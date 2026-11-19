import type { Habilidade } from '../tipos'

type ListaHabilidadesProps = {
  habilidades: Habilidade[]
}

const BARRA = {
  básico: 'w-1/3',
  intermediário: 'w-2/3',
  avançado: 'w-full',
}

export function ListaHabilidades({ habilidades }: ListaHabilidadesProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {habilidades.map((h) => (
        <li key={h.id} className="rounded-xl bg-cruzeiro-claro p-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-cruzeiro-escuro">{h.nome}</span>
            <span className="text-xs font-semibold uppercase text-cruzeiro">{h.nivel}</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white">
            <div className={`h-2 rounded-full bg-cruzeiro ${BARRA[h.nivel]}`} />
          </div>
        </li>
      ))}
    </ul>
  )
}
