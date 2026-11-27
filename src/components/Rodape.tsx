type RodapeProps = {
  nome: string
  ano: number
}

export function Rodape({ nome, ano }: RodapeProps) {
  return (
    <footer className="mt-12 bg-cruzeiro-escuro py-8 text-center text-sm text-blue-200">
       {nome} - Feito com React, TypeScript e Tailwind CSS; IFTM - {ano}.
    </footer>
  )
}
