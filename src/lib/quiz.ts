import { EMPRESAS } from './dados.ts'
import type { Empresa } from '../data/types.ts'

export type Pergunta = {
  texto: string
  opcoes: string[]
  correta: number
  explicacao: string
  fonte: string
  empresa: string
}

export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function embaralhar<T>(arr: T[], r: () => number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function montar(certa: string, erradas: string[], r: () => number) {
  const opcoes = embaralhar([certa, ...erradas.slice(0, 3)], r)
  return { opcoes, correta: opcoes.indexOf(certa) }
}

const comFundadores = (e: Empresa) =>
  !e.fundadores.includes('veja a fonte') && !e.fundadores.includes('Governo')

export function gerarPerguntas(seed: number, total = 8): Pergunta[] {
  const r = rng(seed)
  const qs: Pergunta[] = []

  for (const e of embaralhar(EMPRESAS.filter(comFundadores), r).slice(0, 3)) {
    const outras = embaralhar(
      EMPRESAS.filter((x) => x.slug !== e.slug && comFundadores(x)),
      r,
    ).map((x) => x.fundadores)
    qs.push({
      texto: `Quem fundou a ${e.nome}?`,
      ...montar(e.fundadores, outras, r),
      explicacao: `${e.nome} foi fundada em ${e.fundacao}.`,
      fonte: e.fontes[0],
      empresa: e.slug,
    })
  }

  for (const e of embaralhar(EMPRESAS, r).slice(0, 3)) {
    const anos = [
      ...new Set(EMPRESAS.filter((x) => x.fundacao !== e.fundacao).map((x) => String(x.fundacao))),
    ]
    qs.push({
      texto: `Em que ano a ${e.nome} foi fundada?`,
      ...montar(String(e.fundacao), embaralhar(anos, r), r),
      explicacao: `${e.nome}: ${e.fundadores}, em ${e.cidade}.`,
      fonte: e.fontes[0],
      empresa: e.slug,
    })
  }

  const garagens = EMPRESAS.filter((e) => e.origemLocal)
  const g = embaralhar(garagens, r)[0]
  const outros = embaralhar(
    EMPRESAS.filter((e) => !e.origemLocal),
    r,
  ).map((e) => e.nome)
  qs.push({
    texto: 'Qual destas empresas nasceu num lugar improvisado?',
    ...montar(g.nome, outros, r),
    explicacao: `${g.nome}: ${g.origemLocal}.`,
    fonte: g.fontes[0],
    empresa: g.slug,
  })

  const paises = [...new Set(EMPRESAS.map((e) => e.pais))]
  const p = embaralhar(EMPRESAS, r)[0]
  qs.push({
    texto: `Em que país nasceu a ${p.nome}?`,
    ...montar(
      p.pais,
      embaralhar(
        paises.filter((x) => x !== p.pais),
        r,
      ),
      r,
    ),
    explicacao: `${p.nome} nasceu em ${p.cidade}.`,
    fonte: p.fontes[0],
    empresa: p.slug,
  })

  return embaralhar(qs, r).slice(0, total)
}
