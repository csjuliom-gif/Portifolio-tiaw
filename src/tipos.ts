
export type Nivel = 'básico' | 'intermediário' | 'avançado'

export type Habilidade = {
  id: number
  nome: string
  nivel: Nivel
}

export type Projeto = {
  id: number
  titulo: string
  descricao: string
  tecnologias: string[]
  emAndamento: boolean
  link?: string
}

export type Rede = {
  id: number
  nome: string
  url: string
}
