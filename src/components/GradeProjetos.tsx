import type { Projeto } from '../tipos'
import { CardProjeto } from './CardProjeto'

type GradeProjetosProps = {
  projetos: Projeto[]
}

export function GradeProjetos({ projetos }: GradeProjetosProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projetos.map((p) => (
        <CardProjeto key={p.id} projeto={p} />
      ))}
    </div>
  )
}
