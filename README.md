# JANVERSE — Informação que te move

Revista digital de games e cinema. Site estático em um único arquivo (`index.html`, com HTML, CSS e JS comentados por seção), pronto para deploy na Vercel.

## Editar o conteúdo

As notícias ficam no início do `<script>`, no array `NEWS`. As listas de cada seção ficam em `HERO`, `LISTS`, `DUO` e `TICKER`.

## Rodar localmente

```bash
python -m http.server 8000
# abra http://localhost:8000
```

## Deploy

Importe o repositório na Vercel (Framework Preset: **Other**). Não precisa de build.
