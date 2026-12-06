import { GLOBAIS } from '../data/empresas-global.ts'
import { BRASILEIRAS } from '../data/empresas-brasil.ts'
import { PESSOAS as PESSOAS_PERFIL } from '../data/pessoas.ts'
import { EQUIPE } from '../data/pessoas-equipe.ts'
import { EXTRAS } from '../data/extras.ts'
import { COLECOES } from '../data/colecoes.ts'
import { FONTES } from '../data/fontes.ts'
import type { Empresa, Marco, Pessoa } from '../data/types.ts'

export const PESSOAS: Pessoa[] = [...PESSOAS_PERFIL, ...EQUIPE]

export const EMPRESAS: Empresa[] = [...GLOBAIS, ...BRASILEIRAS].map((e) => {
  const x = EXTRAS[e.slug]
  if (!x) throw new Error(`Falta história e vídeos para ${e.slug}`)
  return {
    ...e,
    historia: x.historia,
    videos: x.videos,
    fontes: [...e.fontes, ...(x.fontes ?? [])],
  }
})

export const empresaPorSlug = (slug: string) => EMPRESAS.find((e) => e.slug === slug)
export const pessoaPorSlug = (slug: string) => PESSOAS.find((p) => p.slug === slug)
export const pessoasDaEmpresa = (slug: string): Pessoa[] =>
  PESSOAS.filter((p) => p.empresa === slug)
export const colecaoPorSlug = (slug: string) => COLECOES.find((c) => c.slug === slug)
export const empresasDaColecao = (slug: string) => EMPRESAS.filter((e) => e.colecoes.includes(slug))

export const decada = (ano: number) => `${Math.floor(ano / 10) * 10}s`

export function anosAteBolsa(e: Empresa): number | null {
  return e.bolsa ? e.bolsa - e.fundacao : null
}

export type MarcoComEmpresa = Marco & { empresa: Empresa }

export function todosMarcos(): MarcoComEmpresa[] {
  return EMPRESAS.flatMap((e) => e.marcos.map((m) => ({ ...m, empresa: e }))).sort(
    (a, b) => a.ano - b.ano || a.empresa.nome.localeCompare(b.empresa.nome, 'pt-BR'),
  )
}

export function fontesUsadas(): string[] {
  const ids = new Set<string>()
  for (const e of EMPRESAS) {
    e.fontes.forEach((f) => ids.add(f))
    e.marcos.forEach((m) => m.fontes.forEach((f) => ids.add(f)))
    e.atencao?.forEach((a) => a.fontes.forEach((f) => ids.add(f)))
    e.serie?.fontes.forEach((f) => ids.add(f))
    e.brasil?.fontes.forEach((f) => ids.add(f))
  }
  for (const p of PESSOAS) {
    p.fontes.forEach((f) => ids.add(f))
    p.frases?.forEach((f) => ids.add(f.fonte))
  }
  return [...ids].filter((id) => id in FONTES)
}

export function normalizar(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

export type ResultadoBusca = {
  tipo: 'empresa' | 'pessoa'
  titulo: string
  sub: string
  href: string
}

export function buscar(consulta: string, limite = 8): ResultadoBusca[] {
  const q = normalizar(consulta)
  if (!q) return []
  const out: ResultadoBusca[] = []
  for (const e of EMPRESAS) {
    const alvo = normalizar(`${e.nome} ${e.setor} ${e.pais} ${e.fundadores} ${e.lider}`)
    if (alvo.includes(q))
      out.push({
        tipo: 'empresa',
        titulo: e.nome,
        sub: `${e.setor} · ${e.pais}`,
        href: `/empresas/${e.slug}/`,
      })
  }
  for (const p of PESSOAS) {
    if (normalizar(`${p.nome} ${p.papel}`).includes(q))
      out.push({ tipo: 'pessoa', titulo: p.nome, sub: p.papel, href: `/pessoas/${p.slug}/` })
  }
  return out.slice(0, limite)
}

export function filtrarEmpresas(
  lista: Empresa[],
  f: { q?: string; setor?: string; pais?: string; decada?: string },
): Empresa[] {
  const q = normalizar(f.q ?? '')
  return lista.filter(
    (e) =>
      (!q || normalizar(`${e.nome} ${e.setor} ${e.fundadores}`).includes(q)) &&
      (!f.setor || e.setor === f.setor) &&
      (!f.pais || e.pais === f.pais) &&
      (!f.decada || decada(e.fundacao) === f.decada),
  )
}

export function formatarNumero(n: number): string {
  return n.toLocaleString('pt-BR')
}
