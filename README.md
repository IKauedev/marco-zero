# Marco Zero

Site estático (Next.js 16, App Router, `output: 'export'`) com a história de empresas e de quem as construiu, sempre com a fonte ao lado. Projeto independente do site Brasil Tudo em Dados; vive nesta pasta com `package.json` próprio.

```bash
cd marco-zero
npm install
npm run dev      # http://localhost:3000
npm run check    # tsc + testes
npm run build    # gera out/
node scripts/check-links.mjs   # confere os links de fontes
```

## Estrutura

- `src/data/`: texto, números e fontes (`sources.ts` é o registro; todo id citado precisa existir).
- `src/lib/`: busca, filtros, quiz e cálculos, com teste.
- `src/components/`: interface (gráficos em SVG próprio, mapa com d3-geo no build).
- Rotas: `/`, `/empresas`, `/empresas/[slug]`, `/pessoas`, `/pessoas/[slug]`, `/colecoes`, `/colecoes/[slug]` (grupos de empresas e de pessoas), `/linha-do-tempo`, `/comparador`, `/mapa`, `/quiz`, `/fontes`.

## Qualidade dos dados

Os textos foram escritos a partir de fontes públicas (Wikipédia e páginas de relações com investidores). Os números dos gráficos e de funcionários foram digitados à mão e arredondados: **confira no relatório oficial antes de divulgar**. Os logos vêm do Wikimedia Commons (arquivos e licenças em `src/data/logo-credits.json`; `node scripts/fetch-logos.mjs` baixa de novo) e, no caso da Vale, do site oficial da empresa. São marcas registradas dos donos.

## Histórias, equipe e vídeos

Cada empresa traz a história em texto (`src/data/extras.ts`), as pessoas que ajudaram a construí-la
(`src/data/people-team.ts`) e vídeos do YouTube checados pelo oEmbed, carregados só após o clique. Produtos que fracassaram ficam em `failures` de cada empresa (seção "O que deu errado"), e coleções podem listar pessoas (`people` em `src/data/collections.ts`).

## Convenções de código

Todo o código (tipos, funções, variáveis, nomes de arquivos de `src/lib`, `src/data` e `scripts`) está em
inglês. O conteúdo exibido no site e as URLs (`/empresas`, `/pessoas`…) continuam em português.

## Mapa e fotos

O mapa usa Leaflet com tiles do OpenStreetMap (zoom até a rua, agrupamento por cidade). As fotos de
pessoas vêm do Wikimedia Commons, só com licença livre (`node --experimental-strip-types
scripts/fetch-photos.mjs`); autor, licença e link ficam em `src/data/photo-credits.json`.
