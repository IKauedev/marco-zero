export type Fonte = { titulo: string; url: string }

export type TipoMarco = 'fundacao' | 'produto' | 'bolsa' | 'expansao' | 'virada' | 'crise'

export const TIPOS: Record<TipoMarco, string> = {
  fundacao: 'Fundação',
  produto: 'Produto',
  bolsa: 'Abertura de capital',
  expansao: 'Expansão e compras',
  virada: 'Virada',
  crise: 'Crise',
}

export type Video = { id: string; titulo: string; canal: string }

export type Marco = { ano: number; texto: string; tipo: TipoMarco; fontes: string[] }

export type Serie = {
  rotulo: string
  unidade: string
  nota?: string
  dados: [number, number][]
  fontes: string[]
  verificado?: string
}

export type Empresa = {
  slug: string
  nome: string
  curto: string
  setor: string
  pais: string
  cidade: string
  coord: [number, number] // latitude, longitude da cidade de origem
  fundacao: number
  bolsa?: number
  bolsaNota?: string
  fundadores: string
  lider: string // quem lidera ou liderou a empresa (texto exibido)
  pessoa?: string // slug do perfil
  origemLocal?: string
  resumo: string
  intro: string
  marcos: Marco[]
  licoes: string[]
  atencao?: { titulo: string; texto: string; fontes: string[] }[]
  serie?: Serie
  funcionarios?: { n: number; ano: number }
  brasil?: { ano: number; texto: string; fontes: string[] }
  colecoes: string[]
  fontes: string[]
  historia: string[]
  videos: Video[]
}

export type EmpresaBase = Omit<Empresa, 'historia' | 'videos'>

export type Pessoa = {
  slug: string
  nome: string
  empresa: string
  papel: string
  nasc?: string
  contribuicao?: string
  formacao?: string
  comeco?: string
  fracasso?: string
  decisao?: string
  frases?: { original: string; traducao: string; contexto: string; fonte: string }[]
  fontes: string[]
}
