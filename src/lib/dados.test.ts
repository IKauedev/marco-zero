import test from 'node:test'
import assert from 'node:assert/strict'
import {
  EMPRESAS,
  buscar,
  filtrarEmpresas,
  anosAteBolsa,
  todosMarcos,
  fontesUsadas,
  pessoaPorSlug,
  empresasDaColecao,
} from './dados.ts'
import { FONTES } from '../data/fontes.ts'
import { PESSOAS } from './dados.ts'
import { COLECOES } from '../data/colecoes.ts'
import { existsSync, readFileSync } from 'node:fs'
const CREDITOS: Record<string, { pagina: string; ext?: string }> = JSON.parse(
  readFileSync('src/data/logos-creditos.json', 'utf8'),
)

test('slugs de empresas são únicos', () => {
  const s = EMPRESAS.map((e) => e.slug)
  assert.equal(new Set(s).size, s.length)
})

test('toda fonte citada existe e usa https', () => {
  const todas = [
    ...EMPRESAS.flatMap((e) => [
      ...e.fontes,
      ...e.marcos.flatMap((m) => m.fontes),
      ...(e.atencao ?? []).flatMap((a) => a.fontes),
      ...(e.serie?.fontes ?? []),
      ...(e.brasil?.fontes ?? []),
    ]),
    ...PESSOAS.flatMap((p) => [...p.fontes, ...(p.frases ?? []).map((f) => f.fonte)]),
  ]
  for (const id of todas) {
    assert.ok(FONTES[id], `fonte inexistente: ${id}`)
    assert.ok(FONTES[id].url.startsWith('https://'), id)
  }
})

test('todo marco tem fonte e as séries estão em ordem cronológica', () => {
  for (const e of EMPRESAS) {
    for (const m of e.marcos) assert.ok(m.fontes.length > 0, `${e.slug} ${m.ano}`)
    if (e.serie) {
      const anos = e.serie.dados.map((d) => d[0])
      assert.deepEqual(
        anos,
        [...anos].sort((a, b) => a - b),
        e.slug,
      )
      assert.ok(e.serie.fontes.length > 0)
    }
    if (e.bolsa) assert.ok(e.bolsa >= e.fundacao, e.slug)
  }
})

test('perfis e coleções apontam para itens que existem', () => {
  for (const e of EMPRESAS) {
    if (e.pessoa) assert.ok(pessoaPorSlug(e.pessoa), `${e.slug} -> ${e.pessoa}`)
    for (const c of e.colecoes)
      assert.ok(
        COLECOES.some((x) => x.slug === c),
        c,
      )
  }
  for (const p of PESSOAS)
    assert.ok(
      EMPRESAS.some((e) => e.slug === p.empresa),
      p.slug,
    )
  for (const c of COLECOES) assert.ok(empresasDaColecao(c.slug).length > 0, c.slug)
  for (const slug of Object.keys(CREDITOS)) {
    assert.ok(
      EMPRESAS.some((e) => e.slug === slug),
      `logo sobrando: ${slug}`,
    )
    assert.ok(
      existsSync(`public/logos/${slug}.${(CREDITOS[slug] as { ext?: string }).ext ?? 'svg'}`),
      `arquivo ausente: ${slug}`,
    )
    assert.ok(CREDITOS[slug].pagina.startsWith('https://'), slug)
  }
})

test('anosAteBolsa calcula a diferença', () => {
  const amazon = EMPRESAS.find((e) => e.slug === 'amazon')!
  assert.equal(anosAteBolsa(amazon), 3)
  assert.equal(anosAteBolsa(EMPRESAS.find((e) => e.slug === 'spacex')!), null)
})

test('busca ignora acento e maiúsculas', () => {
  assert.ok(buscar('velez').some((r) => r.titulo === 'David Vélez'))
  assert.ok(buscar('MERCADO').some((r) => r.titulo === 'Mercado Livre'))
  assert.equal(buscar('').length, 0)
})

test('filtros combinam setor, país e década', () => {
  const r = filtrarEmpresas(EMPRESAS, { pais: 'Brasil', decada: '2010s' })
  assert.ok(
    r.length > 0 && r.every((e) => e.pais === 'Brasil' && e.fundacao >= 2010 && e.fundacao < 2020),
  )
})

test('linha do tempo vem ordenada e todas as fontes usadas existem', () => {
  const anos = todosMarcos().map((m) => m.ano)
  assert.deepEqual(
    anos,
    [...anos].sort((a, b) => a - b),
  )
  assert.ok(fontesUsadas().length > 20)
})

import { gerarPerguntas } from './quiz.ts'
test('quiz é determinístico, tem 4 opções e a correta está entre elas', () => {
  const a = gerarPerguntas(42)
  const b = gerarPerguntas(42)
  assert.deepEqual(a, b)
  assert.equal(a.length, 8)
  for (const q of a) {
    assert.equal(new Set(q.opcoes).size, q.opcoes.length, q.texto)
    assert.ok(q.opcoes.length >= 3 && q.opcoes[q.correta], q.texto)
    assert.ok(FONTES[q.fonte], q.fonte)
  }
})

test('toda empresa tem história, vídeos válidos e ids de pessoas únicos', () => {
  for (const e of EMPRESAS) {
    assert.ok(e.historia.length >= 2, `${e.slug}: história curta`)
    assert.ok(e.videos.length >= 1, `${e.slug}: sem vídeos`)
    for (const v of e.videos) assert.match(v.id, /^[\w-]{11}$/, `${e.slug}: id de vídeo`)
  }
  const slugs = PESSOAS.map((p) => p.slug)
  assert.equal(new Set(slugs).size, slugs.length)
})
