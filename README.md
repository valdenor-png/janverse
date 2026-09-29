# JANVERSE — Notícias de Games e Cinema

Portal de notícias, história e tecnologia de games e cinema.
Site estático em HTML, CSS e JS, pronto para deploy na Vercel.

## Estrutura

- `index.html`: a página inicial.
- `css/style.css`: o visual (cores e fontes em variáveis no topo).
- `js/data.js`: todo o conteúdo (notícias, linha do tempo, guias, vídeos).
- `js/hero3d.js`: o objeto 3D do hero (Three.js, só no desktop).
- `js/main.js`: renderização, animações (GSAP + ScrollTrigger), Lenis, busca e filtros.

## Rodar localmente

```bash
python -m http.server 8000
# abra http://localhost:8000
```

## Deploy

Importe o repositório na Vercel (Framework Preset: **Other**). Não precisa de build.
