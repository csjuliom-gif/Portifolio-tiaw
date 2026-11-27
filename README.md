# Meu Portfólio em React

Atividade 1 de Tecnologias para Interfaces de Aplicações Web (ADS - IFTM Uberaba).

Fiz uma página de apresentação usando Vite, React, TypeScript e Tailwind CSS 4. As cores são azul e branco, inspiradas no Cruzeiro.

![Print da aplicação](print.jpg)

## Como rodar

```
npm install
npm run dev
```

Depois é só abrir o endereço que aparece no terminal (geralmente http://localhost:5173).

## O que eu fiz

- Os dados ficam em `src/dados.ts` e os tipos em `src/tipos.ts`.
- As habilidades e os projetos são arrays tipados e aparecem na tela com `.map()` usando o id como `key`.
- O selo "em andamento" só aparece nos projetos que estão em andamento, e o link "Ver projeto" só aparece se o projeto tiver link.
- A página é responsiva: 1 coluna no celular, 2 no tablet e 3 no computador. Os cards mudam quando passa o mouse.
- A foto tem `alt` e os títulos seguem a ordem h1, h2 e h3.
- O único arquivo CSS é o `index.css`, com o import do Tailwind e as cores criadas no `@theme`.

## Componentes

- `Cabecalho`: foto, nome, curso, período e links das redes.
- `Painel`: caixa com título que recebe o conteúdo pelo `children`. Usei para Sobre, Habilidades, Projetos e Contato.
- `ListaHabilidades`: lista as habilidades com uma barra mostrando o nível.
- `GradeProjetos`: monta a grade e cria um `CardProjeto` para cada projeto.
- `CardProjeto`: card com título, descrição e tecnologias do projeto.
- `Contato`: mostra meu e-mail.
- `Rodape`: nome, créditos e ano.
