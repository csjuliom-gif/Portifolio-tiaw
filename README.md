# Meu Portfólio em React

Atividade 1 da disciplina **Tecnologias para Interfaces de Aplicações Web** (ADS – IFTM Uberaba).
Página de apresentação pessoal feita com **Vite + React + TypeScript + Tailwind CSS v4**.

![Print da aplicação](print.jpg)

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço mostrado no terminal (normalmente http://localhost:5173).

## O que foi feito

- Dados (perfil, habilidades, projetos, redes) em arrays tipados em `src/dados.ts`, com os tipos em `src/tipos.ts`.
- Listas renderizadas com `.map()` e `key` (id).
- Renderização condicional: selo "em andamento" e link "Ver projeto" só aparecem quando existem.
- Layout responsivo (mobile-first): 1 coluna no celular, 2 no tablet e 3 no desktop; hover nos cards e botões.
- Imagem com `alt` e títulos em ordem (h1 → h2 → h3).
- Sem arquivos .css próprios além do `index.css` (só `@import "tailwindcss"`).

## Componentes (`src/components`)

| Componente | O que faz |
|---|---|
| `Cabecalho` | Mostra foto, nome (h1), curso, período e os links das redes. |
| `Painel` | Caixa com título (h2) que embrulha qualquer conteúdo via `children`. |
| `ListaHabilidades` | Lista as habilidades com um selo colorido por nível (básico/intermediário/avançado). |
| `GradeProjetos` | Grade responsiva que gera um `CardProjeto` para cada projeto do array. |
| `CardProjeto` | Card de um projeto (h3), com tecnologias, selo "em andamento" e link condicionais. |
| `Contato` | Mostra o e-mail e os links das redes sociais. |
| `Rodape` | Ano e créditos (recebe nome e ano por props). |
