export type Colecao = { slug: string; nome: string; descricao: string; nota?: string }

export const COLECOES: Colecao[] = [
  {
    slug: 'unicornios-brasileiros',
    nome: 'Unicórnios brasileiros',
    descricao:
      'Startups do país que chegaram a valer mais de US$ 1 bilhão antes de abrir capital, segundo a imprensa e bases de mercado.',
    nota: 'Valor de mercado de empresa fechada é estimativa a partir de rodadas de investimento.',
  },
  {
    slug: 'garagem',
    nome: 'Nasceram em lugares improvisados',
    descricao:
      'Garagens, dormitórios, apartamentos e até lanchonetes: onde começaram algumas das maiores empresas do mundo.',
  },
  {
    slug: 'saida-forcada',
    nome: 'Fundadores que saíram à força',
    descricao:
      'Líderes que foram afastados ou pressionados a deixar o cargo da própria empresa, e o que aconteceu depois.',
    nota: 'Cada caso tem circunstâncias próprias. Veja o contexto na página de cada empresa.',
  },
  {
    slug: 'quase-faliram',
    nome: 'Empresas que quase faliram',
    descricao:
      'Crises de caixa, falhas técnicas e pandemia: histórias de empresas que chegaram perto do fim e seguiram.',
  },
]
