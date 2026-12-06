export type Collection = { slug: string; name: string; description: string; note?: string }

export const COLLECTIONS: Collection[] = [
  {
    slug: 'unicornios-brasileiros',
    name: 'Unicórnios brasileiros',
    description:
      'Startups do país que chegaram a valer mais de US$ 1 bilhão antes de abrir capital, segundo a imprensa e bases de mercado.',
    note: 'Valor de mercado de empresa fechada é estimativa a partir de rodadas de investimento.',
  },
  {
    slug: 'garagem',
    name: 'Nasceram em lugares improvisados',
    description:
      'Garagens, dormitórios, apartamentos e até lanchonetes: onde começaram algumas das maiores empresas do mundo.',
  },
  {
    slug: 'saida-forcada',
    name: 'Fundadores que saíram à força',
    description:
      'Líderes que foram afastados ou pressionados a deixar o cargo da própria empresa, e o que aconteceu depois.',
    note: 'Cada caso tem circunstâncias próprias. Veja o contexto na página de cada empresa.',
  },
  {
    slug: 'quase-faliram',
    name: 'Empresas que quase faliram',
    description:
      'Crises de caixa, falhas técnicas e pandemia: histórias de empresas que chegaram perto do fim e seguiram.',
  },
]
