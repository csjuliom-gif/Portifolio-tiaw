import type { Projeto } from '../tipos'

type CardProjetoProps = {
  projeto: Projeto
}

export function CardProjeto({ projeto }: CardProjetoProps) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-cruzeiro hover:shadow-xl">
      {projeto.emAndamento && (
        <p className="mb-3">
          <span className="rounded-full bg-cruzeiro px-3 py-1 text-xs font-bold text-white">em andamento</span>
        </p>
      )}
      <h3 className="text-xl font-bold text-cruzeiro-escuro group-hover:text-cruzeiro">{projeto.titulo}</h3>
      <p className="mt-2 text-slate-600">{projeto.descricao}</p>
      <ul className="mt-4 flex gap-2">
        {projeto.tecnologias.map((tec) => (
          <li key={tec} className="rounded-md bg-cruzeiro-claro px-2 py-1 text-xs font-semibold text-cruzeiro">
            {tec}
          </li>
        ))}
      </ul>
      {projeto.link && (
        <a href={projeto.link} className="mt-4 font-bold text-cruzeiro">
          Ver projeto →
        </a>
      )}
    </article>
  )
}
