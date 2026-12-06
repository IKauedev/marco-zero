export type Collection = {
  slug: string
  name: string
  description: string
  note?: string
  people?: string[] // person slugs, for collections about people
}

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
  {
    slug: 'o-que-deu-errado',
    name: 'O que deu errado',
    description:
      'Produtos e decisões que não vingaram em empresas que, de resto, deram certo: o que foi lançado, o que se esperava e o que aconteceu.',
    note: 'Fracasso de um produto não define a empresa. Cada caso traz a fonte na página da empresa.',
  },
  {
    slug: 'comecaram-em-outro-negocio',
    name: 'Começaram em outro negócio',
    description:
      'Empresas que nasceram em um ramo bem diferente do atual: cartas de baralho, celulose, fábrica de lã, DVD pelo correio.',
  },
  {
    slug: 'centenarias',
    name: 'Empresas centenárias',
    description:
      'Empresas com mais de cem anos de história, ou que descendem de marcas com mais de cem anos.',
    note: 'A Ambev nasceu em 1999 da união de duas cervejarias de 1885 e 1888; a Renner se separou do Grupo A.J. Renner em 1965, mas sua origem é de 1922.',
  },
  {
    slug: 'fundadores-imigrantes',
    name: 'Fundadores imigrantes',
    description:
      'Pessoas que nasceram em um país e construíram a empresa em outro, ou foram morar no exterior ainda jovens.',
    note: 'A lista traz só quem tem a origem registrada nas fontes do site.',
    people: ['elon-musk', 'jensen-huang', 'andy-grove', 'sergey-brin', 'david-velez'],
  },
  {
    slug: 'mulheres-que-lideraram',
    name: 'Mulheres que lideraram',
    description:
      'Mulheres que fundaram, cofundaram ou comandaram empresas e áreas inteiras, de uma loja do interior paulista à operação de gigantes de tecnologia.',
    people: [
      'luiza-trajano',
      'susan-wojcicki',
      'sheryl-sandberg',
      'gwynne-shotwell',
      'rosalia-mera',
    ],
  },
]
