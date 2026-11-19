import type { Habilidade, Projeto, Rede } from './tipos'

export const perfil = {
  nome: 'Julio Cesar Martins Junior',
  curso: 'Análise e Desenvolvimento de Sistemas - IFTM Uberaba',
  periodo: 3,
  avatarUrl: 'https://placehold.co/160x160/e8eefb/0033a0?text=Foto',
  email: 'julio.martins@estudante.iftm.edu.br',
  sobre:
    'Sou estudante de Análise e Desenvolvimento de Sistemas no IFTM. Já desenvolvi projetos em Java e C ' +
    'e agora estou aprendendo a criar interfaces web com Angular, React, TypeScript e Tailwind.',
}

export const redes: Rede[] = [
  { id: 1, nome: 'GitHub', url: 'https://github.com/SEU-USUARIO' },
  { id: 2, nome: 'LinkedIn', url: 'https://www.linkedin.com/in/SEU-USUARIO' },
]

export const habilidades: Habilidade[] = [
  { id: 8, nome: 'Java', nivel: 'intermediário' },
  { id: 9, nome: 'C', nivel: 'intermediário' },
  { id: 1, nome: 'HTML e CSS', nivel: 'intermediário' },
  { id: 2, nome: 'JavaScript', nivel: 'intermediário' },
  { id: 3, nome: 'Angular', nivel: 'básico' },
  { id: 4, nome: 'React', nivel: 'básico' },
  { id: 5, nome: 'TypeScript', nivel: 'básico' },
  { id: 6, nome: 'Tailwind CSS', nivel: 'básico' },
  { id: 7, nome: 'Git e GitHub', nivel: 'básico' },
]

export const projetos: Projeto[] = [
  {
    id: 1,
    titulo: 'Sistema de Restaurante (POO)',
    descricao:
      'Sistema em Java para gerenciar um restaurante: mesas, comandas, pedidos, cardápio, reservas, ' +
      'pagamentos, fechamento de caixa e programa de fidelidade. Organizado em classes de modelo, DAO e telas.',
    tecnologias: ['Java', 'POO', 'DAO'],
    emAndamento: true,
  },
  {
    id: 2,
    titulo: 'Calculadora de IMC',
    descricao:
      'Aplicação web que calcula o IMC com validação do formulário, mostra a classificação com cor ' +
      'e guarda um histórico com média e opção de remover cálculos.',
    tecnologias: ['Angular', 'TypeScript', 'SCSS'],
    emAndamento: false,
  },
  {
    id: 3,
    titulo: 'Meu Portfólio em React',
    descricao: 'Esta página: componentes com props tipadas, listas com .map() e layout responsivo com Tailwind.',
    tecnologias: ['React', 'TypeScript', 'Tailwind'],
    emAndamento: true,
  },
]
