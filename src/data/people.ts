import type { Person } from './types.ts'

export const PEOPLE: Person[] = [
  {
    slug: 'elon-musk',
    name: 'Elon Musk',
    company: 'spacex',
    role: 'Fundador e CEO da SpaceX; CEO da Tesla',
    born: '1971, Pretória (África do Sul)',
    education:
      'Mudou-se para o Canadá aos 17 anos e depois estudou na Universidade da Pensilvânia, onde fez graduação em economia e em física.',
    beginning:
      'Fundou a Zip2 e a X.com, que se uniu a outra empresa e virou o PayPal, vendido ao eBay em 2002.',
    firstFailure: 'Os três primeiros lançamentos do foguete Falcon 1 falharam, entre 2006 e 2008.',
    hardDecision:
      'Em 2008, com a SpaceX e a Tesla em dificuldade de caixa, usou recursos próprios para manter as duas empresas.',
    sources: ['musk', 'spacex', 'tesla'],
  },
  {
    slug: 'david-velez',
    name: 'David Vélez',
    company: 'nubank',
    role: 'Fundador e CEO do Nubank',
    born: 'Colômbia',
    education: 'Estudou na Universidade Stanford (EUA), onde também fez MBA.',
    beginning:
      'Trabalhou no mercado financeiro e em capital de risco na América Latina antes de criar o Nubank.',
    hardDecision:
      'Mudou-se para o Brasil para fundar um banco digital num mercado dominado por poucos bancos.',
    sources: ['velez', 'nubank'],
  },
  {
    slug: 'jeff-bezos',
    name: 'Jeff Bezos',
    company: 'amazon',
    role: 'Fundador da Amazon; CEO até 2021',
    born: '1964, Albuquerque (EUA)',
    education:
      'Graduou-se em engenharia elétrica e ciência da computação na Universidade de Princeton.',
    beginning: 'Trabalhou em Wall Street, no fundo D. E. Shaw, antes de fundar a Amazon.',
    firstFailure: 'O Fire Phone, lançado em 2014, foi descontinuado em 2015.',
    hardDecision: 'Deixou o emprego em 1994 para criar uma livraria online.',
    quotes: [
      {
        original:
          'Day 2 is stagnation followed by irrelevance followed by excruciating, painful decline followed by death. And that is why it is always Day 1.',
        translation:
          'O dia 2 é estagnação, seguida de irrelevância, seguida de declínio doloroso e morte. Por isso é sempre o dia 1.',
        context: 'Carta aos acionistas da Amazon, 2016',
        getSource: 'irAmazon',
      },
    ],
    sources: ['bezos', 'amazon', 'irAmazon'],
  },
  {
    slug: 'jensen-huang',
    name: 'Jensen Huang',
    company: 'nvidia',
    role: 'Cofundador e CEO da Nvidia',
    born: '1963, Tainan (Taiwan)',
    education:
      'Cresceu nos EUA, graduou-se em engenharia elétrica na Universidade Estadual do Oregon e fez mestrado em Stanford.',
    beginning: 'Trabalhou nas fabricantes de chips AMD e LSI Logic antes de cofundar a Nvidia.',
    firstFailure:
      'O primeiro chip, o NV1, vendeu mal, e a empresa passou por dificuldades nos anos 1990.',
    hardDecision:
      'Investiu no CUDA, plataforma de software que levou as GPUs à computação geral e depois à inteligência artificial.',
    sources: ['huang', 'nvidia', 'nv1'],
  },
  {
    slug: 'marcos-galperin',
    name: 'Marcos Galperin',
    company: 'mercado-livre',
    role: 'Fundador do Mercado Livre',
    born: '1971, Buenos Aires (Argentina)',
    education: 'Estudou na Universidade da Pensilvânia e fez MBA em Stanford.',
    hardDecision:
      'Criou a empresa em 1999 enquanto fazia o MBA, adaptando o modelo de leilões online à América Latina.',
    sources: ['galperin', 'ml'],
  },
  {
    slug: 'steve-jobs',
    name: 'Steve Jobs',
    company: 'apple',
    role: 'Cofundador da Apple',
    born: '1955, San Francisco (EUA)',
    education:
      'Entrou no Reed College e saiu depois de um semestre, mas continuou a assistir a aulas, como a de caligrafia.',
    beginning: 'Trabalhou na Atari e fundou a Apple com Steve Wozniak em 1976.',
    firstFailure: 'Foi afastado da Apple em 1985 e fundou a NeXT, que a Apple comprou em 1997.',
    hardDecision:
      'Ao voltar em 1997, fechou acordo com a Microsoft, que investiu US$ 150 milhões na Apple.',
    quotes: [
      {
        original: 'Stay hungry. Stay foolish.',
        translation: 'Continuem famintos. Continuem tolos.',
        context: 'Discurso de formatura em Stanford, 2005',
        getSource: 'jobs',
      },
    ],
    sources: ['jobs', 'apple'],
  },
  {
    slug: 'larry-page',
    name: 'Larry Page',
    company: 'google',
    role: 'Cofundador do Google',
    born: '1973, Michigan (EUA)',
    education:
      'Graduou-se em engenharia da computação em Michigan e fez mestrado e doutorado em Stanford, onde conheceu Sergey Brin.',
    beginning: 'Criou com Brin o algoritmo PageRank, base do Google.',
    hardDecision: 'Em 2015, reorganizou a empresa na holding Alphabet.',
    sources: ['page', 'google', 'alphabet'],
  },
  {
    slug: 'mark-zuckerberg',
    name: 'Mark Zuckerberg',
    company: 'meta',
    role: 'Cofundador e CEO da Meta',
    born: '1984, White Plains (EUA)',
    education: 'Entrou em Harvard e deixou o curso para se dedicar ao Facebook.',
    firstFailure:
      'Em 2003, o Facemash, site que criou em Harvard, gerou processo disciplinar na universidade.',
    hardDecision: 'Em 2006, recusou uma oferta de compra do Yahoo! de cerca de US$ 1 bilhão.',
    quotes: [
      {
        original: 'Move fast and break things.',
        translation: 'Mova-se rápido e quebre coisas.',
        context: 'Carta de Zuckerberg aos investidores na abertura de capital, 2012',
        getSource: 'yahooFb',
      },
    ],
    sources: ['zuck', 'meta', 'harvard', 'yahooFb'],
  },
  {
    slug: 'bill-gates',
    name: 'Bill Gates',
    company: 'microsoft',
    role: 'Cofundador da Microsoft',
    born: '1955, Seattle (EUA)',
    education: 'Estudou em Harvard e saiu em 1975 para fundar a Microsoft com Paul Allen.',
    hardDecision:
      'Ao fechar o acordo com a IBM, licenciou o MS-DOS em vez de vendê-lo, mantendo o direito de oferecê-lo a outros fabricantes.',
    sources: ['gates', 'microsoft', 'dos'],
  },
  {
    slug: 'reed-hastings',
    name: 'Reed Hastings',
    company: 'netflix',
    role: 'Cofundador da Netflix',
    born: '1960, Boston (EUA)',
    education:
      'Graduou-se em matemática no Bowdoin College e fez mestrado em ciência da computação em Stanford.',
    beginning:
      'Fundou a empresa de software Pure Software, vendida em 1997, antes de criar a Netflix.',
    firstFailure:
      'Em 2011, o plano de separar o serviço de DVDs (Qwikster) irritou assinantes e foi cancelado.',
    hardDecision: 'Em 2007, lançou o streaming, mesmo com o negócio de DVDs ainda lucrativo.',
    sources: ['hastings', 'netflix', 'qwikster'],
  },
  {
    slug: 'daniel-ek',
    name: 'Daniel Ek',
    company: 'spotify',
    role: 'Cofundador do Spotify',
    born: '1983, Estocolmo (Suécia)',
    beginning:
      'Começou a trabalhar como programador ainda jovem e passou por empresas de tecnologia antes de fundar o Spotify.',
    hardDecision:
      'Fechou acordos com gravadoras antes do lançamento, para oferecer música legal em vez de pirata.',
    sources: ['ek', 'spotify'],
  },
  {
    slug: 'brian-chesky',
    name: 'Brian Chesky',
    company: 'airbnb',
    role: 'Cofundador e CEO do Airbnb',
    born: '1981, Niskayuna (EUA)',
    education: 'Formou-se em design industrial na Rhode Island School of Design.',
    beginning: 'Em 2007, alugou colchões infláveis no apartamento com Joe Gebbia.',
    hardDecision: 'Em maio de 2020, demitiu cerca de 25% do quadro por causa da pandemia.',
    sources: ['chesky', 'airbnb'],
  },
  {
    slug: 'travis-kalanick',
    name: 'Travis Kalanick',
    company: 'uber',
    role: 'Cofundador do Uber',
    born: '1976, Los Angeles (EUA)',
    education: 'Abandonou o curso na UCLA para abrir uma empresa.',
    firstFailure:
      'A Scour, sua primeira empresa, foi processada pela indústria de mídia e faliu no início dos anos 2000.',
    hardDecision:
      'Em junho de 2017, renunciou ao cargo de CEO do Uber sob pressão de investidores.',
    sources: ['kalanick', 'uber', 'scour'],
  },
  {
    slug: 'sam-altman',
    name: 'Sam Altman',
    company: 'openai',
    role: 'CEO da OpenAI',
    born: '1985, Chicago (EUA)',
    education: 'Estudou na Universidade Stanford e abandonou o curso para criar a empresa Loopt.',
    beginning: 'Fundou a Loopt, vendida em 2012, e presidiu a aceleradora Y Combinator.',
    firstFailure:
      'A Loopt, aplicativo de localização por celular, não atingiu o crescimento esperado e foi vendida em 2012.',
    hardDecision:
      'Foi afastado pelo conselho da OpenAI em novembro de 2023 e voltou ao cargo cinco dias depois.',
    sources: ['altman', 'openai', 'loopt'],
  },
  {
    slug: 'luiza-trajano',
    name: 'Luiza Helena Trajano',
    company: 'magalu',
    role: 'Presidente do conselho do Magalu',
    born: '1951, Franca (SP)',
    beginning:
      'Começou a trabalhar na loja da família ainda jovem e liderou a empresa por décadas.',
    hardDecision:
      'Passou o comando executivo para o sobrinho Frederico Trajano em 2016, e continuou no conselho.',
    sources: ['luiza', 'magalu'],
  },
  {
    slug: 'jorge-paulo-lemann',
    name: 'Jorge Paulo Lemann',
    company: 'ambev',
    role: 'Empresário, acionista da Ambev',
    born: '1939, Rio de Janeiro',
    education: 'Graduou-se em economia na Universidade Harvard.',
    beginning:
      'Foi tenista profissional antes de se dedicar ao mercado financeiro e, com sócios, ao Banco Garantia.',
    hardDecision: 'Em 1989 comprou a Brahma e, em 1999, uniu a empresa à Antarctica.',
    sources: ['lemann', 'ambev'],
  },
  {
    slug: 'ozires-silva',
    name: 'Ozires Silva',
    company: 'embraer',
    role: 'Primeiro presidente da Embraer',
    born: '1931, Bauru (SP)',
    education: 'Engenheiro aeronáutico formado no ITA.',
    beginning: 'Liderou o projeto do avião Bandeirante no Centro Técnico Aeroespacial.',
    hardDecision: 'Defendeu a criação de uma empresa para produzir o Bandeirante em série.',
    sources: ['ozires', 'embraer'],
  },
]
