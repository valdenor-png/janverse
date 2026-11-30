# JANVERSE — Informação que te move

Revista digital de games e cinema. Trabalho da disciplina **Programação Web** (Licenciatura em Informática, IFPA Campus Castanhal): planejamento, desenvolvimento e publicação de um website.

A documentação completa do trabalho (metodologia, arquitetura, identidade visual, requisitos) está na página **`projeto.html`** do próprio site.

## Páginas

| Arquivo | Página |
|---|---|
| `index.html` | Início |
| `games.html` | Games |
| `cinema.html` | Cinema |
| `tecnologia.html` | Tecnologia |
| `agenda.html` | Agenda de lançamentos |
| `sobre.html` | Quem somos |
| `contato.html` | Contato (formulário com validação) |
| `projeto.html` | Documentação do projeto |

## Estrutura

```
css/style.css   estilo único de todas as páginas
js/dados.js     notícias (NEWS), fontes (SRC), listas e agenda (AGENDA)
js/main.js      interações: busca, filtros, formulário, contagem, animações
```

## Editar o conteúdo

As notícias ficam em `js/dados.js`, no array `NEWS` (fontes em `SRC`). As listas de cada seção ficam em `HERO`, `LISTS`, `DUO` e `TICKER`. As datas de estreia ficam em `AGENDA`. Cabeçalho, menu e rodapé se repetem em cada arquivo `.html`.

## Rodar localmente

```bash
python -m http.server 8000
# abra http://localhost:8000
```

## Deploy

Importe o repositório na Vercel (Framework Preset: **Other**). Não precisa de build.
