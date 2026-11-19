import { Cabecalho } from './components/Cabecalho'
import { Painel } from './components/Painel'
import { ListaHabilidades } from './components/ListaHabilidades'
import { GradeProjetos } from './components/GradeProjetos'
import { Contato } from './components/Contato'
import { Rodape } from './components/Rodape'
import { perfil, redes, habilidades, projetos } from './dados'

function App() {
  return (
    <div className="bg-slate-50">
      <Cabecalho
        nome={perfil.nome}
        curso={perfil.curso}
        periodo={perfil.periodo}
        avatarUrl={perfil.avatarUrl}
        redes={redes}
      />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <Painel id="sobre" titulo="Sobre mim">
          <p className="leading-relaxed text-slate-700">{perfil.sobre}</p>
        </Painel>

        <Painel id="habilidades" titulo="Habilidades">
          <ListaHabilidades habilidades={habilidades} />
        </Painel>

        <Painel id="projetos" titulo="Projetos">
          <GradeProjetos projetos={projetos} />
        </Painel>

        <Painel id="contato" titulo="Contato">
          <Contato email={perfil.email} redes={redes} />
        </Painel>
      </main>

      <Rodape nome={perfil.nome} ano={2026} />
    </div>
  )
}

export default App
