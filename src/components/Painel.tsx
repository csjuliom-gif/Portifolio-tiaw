import type { ReactNode } from 'react'

type PainelProps = {
  id: string
  titulo: string
  children: ReactNode
}

export function Painel({ id, titulo, children }: PainelProps) {
  return (
    <section id={id} className="rounded-2xl border border-cruzeiro bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-cruzeiro">{titulo}</h2>
      {children}
    </section>
  )
}
