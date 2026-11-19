type RodapeProps = {
  nome: string
  ano: number
}

export function Rodape({ nome, ano }: RodapeProps) {
  return (
    <footer className="mt-12 bg-cruzeiro-escuro py-8 text-center text-sm text-blue-200">
      © {ano} {nome} · Feito com React, TypeScript e Tailwind CSS · TIAW – IFTM
    </footer>
  )
}
