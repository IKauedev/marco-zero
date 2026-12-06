import type { Pessoa } from './types.ts'

export const PESSOAS: Pessoa[] = [
  {
    slug: 'elon-musk',
    nome: 'Elon Musk',
    empresa: 'spacex',
    papel: 'Fundador e CEO da SpaceX; CEO da Tesla',
    nasc: '1971, Pretória (África do Sul)',
    formacao:
      'Mudou-se para o Canadá aos 17 anos e depois estudou na Universidade da Pensilvânia, onde fez graduação em economia e em física.',
    comeco:
      'Fundou a Zip2 e a X.com, que se uniu a outra empresa e virou o PayPal, vendido ao eBay em 2002.',
    fracasso: 'Os três primeiros lançamentos do foguete Falcon 1 falharam, entre 2006 e 2008.',
    decisao:
      'Em 2008, com a SpaceX e a Tesla em dificuldade de caixa, usou recursos próprios para manter as duas empresas.',
    fontes: ['musk', 'spacex', 'tesla'],
  },
  {
    slug: 'david-velez',
    nome: 'David Vélez',
    empresa: 'nubank',
    papel: 'Fundador e CEO do Nubank',
    nasc: 'Colômbia',
    formacao: 'Estudou na Universidade Stanford (EUA), onde também fez MBA.',
    comeco:
      'Trabalhou no mercado financeiro e em capital de risco na América Latina antes de criar o Nubank.',
    decisao:
      'Mudou-se para o Brasil para fundar um banco digital num mercado dominado por poucos bancos.',
    fontes: ['velez', 'nubank'],
  },
  {
    slug: 'jeff-bezos',
    nome: 'Jeff Bezos',
    empresa: 'amazon',
    papel: 'Fundador da Amazon; CEO até 2021',
    nasc: '1964, Albuquerque (EUA)',
    formacao:
      'Graduou-se em engenharia elétrica e ciência da computação na Universidade de Princeton.',
    comeco: 'Trabalhou em Wall Street, no fundo D. E. Shaw, antes de fundar a Amazon.',
    fracasso: 'O Fire Phone, lançado em 2014, foi descontinuado em 2015.',
    decisao: 'Deixou o emprego em 1994 para criar uma livraria online.',
    frases: [
      {
        original:
          'Day 2 is stagnation followed by irrelevance followed by excruciating, painful decline followed by death. And that is why it is always Day 1.',
        traducao:
          'O dia 2 é estagnação, seguida de irrelevância, seguida de declínio doloroso e morte. Por isso é sempre o dia 1.',
        contexto: 'Carta aos acionistas da Amazon, 2016',
        fonte: 'irAmazon',
      },
    ],
    fontes: ['bezos', 'amazon', 'irAmazon'],
  },
  {
    slug: 'jensen-huang',
    nome: 'Jensen Huang',
    empresa: 'nvidia',
    papel: 'Cofundador e CEO da Nvidia',
    nasc: '1963, Tainan (Taiwan)',
    formacao:
      'Cresceu nos EUA, graduou-se em engenharia elétrica na Universidade Estadual do Oregon e fez mestrado em Stanford.',
    comeco: 'Trabalhou nas fabricantes de chips AMD e LSI Logic antes de cofundar a Nvidia.',
    fracasso:
      'O primeiro chip, o NV1, vendeu mal, e a empresa passou por dificuldades nos anos 1990.',
    decisao:
      'Investiu no CUDA, plataforma de software que levou as GPUs à computação geral e depois à inteligência artificial.',
    fontes: ['huang', 'nvidia', 'nv1'],
  },
  {
    slug: 'marcos-galperin',
    nome: 'Marcos Galperin',
    empresa: 'mercado-livre',
    papel: 'Fundador do Mercado Livre',
    nasc: '1971, Buenos Aires (Argentina)',
    formacao: 'Estudou na Universidade da Pensilvânia e fez MBA em Stanford.',
    decisao:
      'Criou a empresa em 1999 enquanto fazia o MBA, adaptando o modelo de leilões online à América Latina.',
    fontes: ['galperin', 'ml'],
  },
  {
    slug: 'steve-jobs',
    nome: 'Steve Jobs',
    empresa: 'apple',
    papel: 'Cofundador da Apple',
    nasc: '1955, San Francisco (EUA)',
    formacao:
      'Entrou no Reed College e saiu depois de um semestre, mas continuou a assistir a aulas, como a de caligrafia.',
    comeco: 'Trabalhou na Atari e fundou a Apple com Steve Wozniak em 1976.',
    fracasso: 'Foi afastado da Apple em 1985 e fundou a NeXT, que a Apple comprou em 1997.',
    decisao:
      'Ao voltar em 1997, fechou acordo com a Microsoft, que investiu US$ 150 milhões na Apple.',
    frases: [
      {
        original: 'Stay hungry. Stay foolish.',
        traducao: 'Continuem famintos. Continuem tolos.',
        contexto: 'Discurso de formatura em Stanford, 2005',
        fonte: 'jobs',
      },
    ],
    fontes: ['jobs', 'apple'],
  },
  {
    slug: 'larry-page',
    nome: 'Larry Page',
    empresa: 'google',
    papel: 'Cofundador do Google',
    nasc: '1973, Michigan (EUA)',
    formacao:
      'Graduou-se em engenharia da computação em Michigan e fez mestrado e doutorado em Stanford, onde conheceu Sergey Brin.',
    comeco: 'Criou com Brin o algoritmo PageRank, base do Google.',
    decisao: 'Em 2015, reorganizou a empresa na holding Alphabet.',
    fontes: ['page', 'google', 'alphabet'],
  },
  {
    slug: 'mark-zuckerberg',
    nome: 'Mark Zuckerberg',
    empresa: 'meta',
    papel: 'Cofundador e CEO da Meta',
    nasc: '1984, White Plains (EUA)',
    formacao: 'Entrou em Harvard e deixou o curso para se dedicar ao Facebook.',
    fracasso:
      'Em 2003, o Facemash, site que criou em Harvard, gerou processo disciplinar na universidade.',
    decisao: 'Em 2006, recusou uma oferta de compra do Yahoo! de cerca de US$ 1 bilhão.',
    frases: [
      {
        original: 'Move fast and break things.',
        traducao: 'Mova-se rápido e quebre coisas.',
        contexto: 'Carta de Zuckerberg aos investidores na abertura de capital, 2012',
        fonte: 'yahooFb',
      },
    ],
    fontes: ['zuck', 'meta', 'harvard', 'yahooFb'],
  },
  {
    slug: 'bill-gates',
    nome: 'Bill Gates',
    empresa: 'microsoft',
    papel: 'Cofundador da Microsoft',
    nasc: '1955, Seattle (EUA)',
    formacao: 'Estudou em Harvard e saiu em 1975 para fundar a Microsoft com Paul Allen.',
    decisao:
      'Ao fechar o acordo com a IBM, licenciou o MS-DOS em vez de vendê-lo, mantendo o direito de oferecê-lo a outros fabricantes.',
    fontes: ['gates', 'microsoft', 'dos'],
  },
  {
    slug: 'reed-hastings',
    nome: 'Reed Hastings',
    empresa: 'netflix',
    papel: 'Cofundador da Netflix',
    nasc: '1960, Boston (EUA)',
    formacao:
      'Graduou-se em matemática no Bowdoin College e fez mestrado em ciência da computação em Stanford.',
    comeco:
      'Fundou a empresa de software Pure Software, vendida em 1997, antes de criar a Netflix.',
    fracasso:
      'Em 2011, o plano de separar o serviço de DVDs (Qwikster) irritou assinantes e foi cancelado.',
    decisao: 'Em 2007, lançou o streaming, mesmo com o negócio de DVDs ainda lucrativo.',
    fontes: ['hastings', 'netflix', 'qwikster'],
  },
  {
    slug: 'daniel-ek',
    nome: 'Daniel Ek',
    empresa: 'spotify',
    papel: 'Cofundador do Spotify',
    nasc: '1983, Estocolmo (Suécia)',
    comeco:
      'Começou a trabalhar como programador ainda jovem e passou por empresas de tecnologia antes de fundar o Spotify.',
    decisao:
      'Fechou acordos com gravadoras antes do lançamento, para oferecer música legal em vez de pirata.',
    fontes: ['ek', 'spotify'],
  },
  {
    slug: 'brian-chesky',
    nome: 'Brian Chesky',
    empresa: 'airbnb',
    papel: 'Cofundador e CEO do Airbnb',
    nasc: '1981, Niskayuna (EUA)',
    formacao: 'Formou-se em design industrial na Rhode Island School of Design.',
    comeco: 'Em 2007, alugou colchões infláveis no apartamento com Joe Gebbia.',
    decisao: 'Em maio de 2020, demitiu cerca de 25% do quadro por causa da pandemia.',
    fontes: ['chesky', 'airbnb'],
  },
  {
    slug: 'travis-kalanick',
    nome: 'Travis Kalanick',
    empresa: 'uber',
    papel: 'Cofundador do Uber',
    nasc: '1976, Los Angeles (EUA)',
    formacao: 'Abandonou o curso na UCLA para abrir uma empresa.',
    fracasso:
      'A Scour, sua primeira empresa, foi processada pela indústria de mídia e faliu no início dos anos 2000.',
    decisao: 'Em junho de 2017, renunciou ao cargo de CEO do Uber sob pressão de investidores.',
    fontes: ['kalanick', 'uber', 'scour'],
  },
  {
    slug: 'sam-altman',
    nome: 'Sam Altman',
    empresa: 'openai',
    papel: 'CEO da OpenAI',
    nasc: '1985, Chicago (EUA)',
    formacao: 'Estudou na Universidade Stanford e abandonou o curso para criar a empresa Loopt.',
    comeco: 'Fundou a Loopt, vendida em 2012, e presidiu a aceleradora Y Combinator.',
    fracasso:
      'A Loopt, aplicativo de localização por celular, não atingiu o crescimento esperado e foi vendida em 2012.',
    decisao:
      'Foi afastado pelo conselho da OpenAI em novembro de 2023 e voltou ao cargo cinco dias depois.',
    fontes: ['altman', 'openai', 'loopt'],
  },
  {
    slug: 'luiza-trajano',
    nome: 'Luiza Helena Trajano',
    empresa: 'magalu',
    papel: 'Presidente do conselho do Magalu',
    nasc: '1951, Franca (SP)',
    comeco: 'Começou a trabalhar na loja da família ainda jovem e liderou a empresa por décadas.',
    decisao:
      'Passou o comando executivo para o sobrinho Frederico Trajano em 2016, e continuou no conselho.',
    fontes: ['luiza', 'magalu'],
  },
  {
    slug: 'jorge-paulo-lemann',
    nome: 'Jorge Paulo Lemann',
    empresa: 'ambev',
    papel: 'Empresário, acionista da Ambev',
    nasc: '1939, Rio de Janeiro',
    formacao: 'Graduou-se em economia na Universidade Harvard.',
    comeco:
      'Foi tenista profissional antes de se dedicar ao mercado financeiro e, com sócios, ao Banco Garantia.',
    decisao: 'Em 1989 comprou a Brahma e, em 1999, uniu a empresa à Antarctica.',
    fontes: ['lemann', 'ambev'],
  },
  {
    slug: 'ozires-silva',
    nome: 'Ozires Silva',
    empresa: 'embraer',
    papel: 'Primeiro presidente da Embraer',
    nasc: '1931, Bauru (SP)',
    formacao: 'Engenheiro aeronáutico formado no ITA.',
    comeco: 'Liderou o projeto do avião Bandeirante no Centro Técnico Aeroespacial.',
    decisao: 'Defendeu a criação de uma empresa para produzir o Bandeirante em série.',
    fontes: ['ozires', 'embraer'],
  },
]
