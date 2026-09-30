# JANVERSE — Informação que te move

Revista digital de games e cinema. Site estático em um único arquivo (`index.html`, com HTML, CSS e JS comentados por seção), pronto para deploy na Vercel.

## Editar o conteúdo

As notícias ficam no início do `<script>`, no array `NEWS` (fontes em `SRC`). As listas de cada seção ficam em `HERO`, `LISTS`, `DUO` e `TICKER`; cada seção mostra 6 notícias e o restante abre no botão "Ver mais". As datas de estreia ficam em `AGENDA`. A lista da Redação é montada a partir dos autores das notícias.

## Rodar localmente

```bash
python -m http.server 8000
# abra http://localhost:8000
```

## Deploy

Importe o repositório na Vercel (Framework Preset: **Other**). Não precisa de build.
