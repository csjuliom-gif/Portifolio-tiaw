type ContatoProps = {
  email: string
}

export function Contato({ email }: ContatoProps) {
  return (
    <div className="flex justify-center">
      <p className="rounded-full bg-cruzeiro px-6 py-3 text-center font-bold text-white">{email}</p>
    </div>
  )
}
