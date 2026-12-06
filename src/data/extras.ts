import type { Video } from './types.ts'

type CompanyExtra = { story: string[]; videos: Video[]; sources?: string[] }

const v = (id: string, channel: string, title: string): Video => ({
  id,
  channel: channel,
  title: title,
})

export const EXTRAS: Record<string, CompanyExtra> = {
  spacex: {
    story: [
      'A SpaceX foi criada em março de 2002 por Elon Musk, que havia vendido sua participação no PayPal quando a empresa foi comprada pelo eBay. A meta era reduzir o custo de chegar ao espaço, o que passava por construir os próprios foguetes em vez de comprá-los prontos.',
      'O começo foi difícil: o foguete Falcon 1 falhou nas três primeiras tentativas. Em 28 de setembro de 2008, a quarta chegou à órbita, e meses depois a NASA assinou um contrato de reabastecimento da Estação Espacial Internacional. Em 2012, a cápsula Dragon foi a primeira de uma empresa privada a acoplar à estação.',
      'A Starlink, rede de internet por satélites, teve os primeiros 60 satélites lançados em maio de 2019. No Brasil, a Anatel autorizou a operação em janeiro de 2022. Gwynne Shotwell é presidente e diretora de operações (COO) da empresa.',
    ],
    videos: [
      v('mq2hymWPN1I', 'SpaceX', 'Falcon 1, Flight 4'),
      v('23GzpbNUyI4', '60 Minutes', '2012: SpaceX: Elon Musk’s race to space'),
    ],
    sources: ['shotwell'],
  },
  tesla: {
    story: [
      'A Tesla foi fundada em julho de 2003 por Martin Eberhard e Marc Tarpenning, engenheiros do Vale do Silício, para fazer carros elétricos esportivos. Em 2004, Elon Musk liderou a primeira grande rodada de investimento e assumiu a presidência do conselho. JB Straubel passou 15 anos na empresa e chegou a diretor de tecnologia (CTO).',
      'Eberhard foi o CEO original até o fim de 2007. Em 2008, em meio a uma crise de caixa, Musk virou CEO e a empresa entregou o primeiro Roadster. A abertura de capital, na Nasdaq, foi em junho de 2010, e o sedã Model S chegou em 2012.',
      'Hoje a Tesla fabrica carros elétricos, baterias estacionárias e painéis solares, e tem sede em Austin, no Texas, segundo a Wikipédia.',
    ],
    videos: [
      v('pQiT2U5E9tI', 'Visual Capitalist', 'The History of Tesla in 5 Minutes'),
      v('v0uhbuiwxn0', 'Elementar', 'A História da Tesla - Histórias de Sucesso #13'),
    ],
    sources: ['eberhard', 'tarpenning', 'straubel', 'secTesla'],
  },
  amazon: {
    story: [
      'Jeff Bezos deixou o fundo D. E. Shaw em 1994 para criar uma livraria online, que começou numa garagem em Bellevue, no estado de Washington. O site entrou no ar em 1995, e a empresa abriu capital na Nasdaq em maio de 1997.',
      'Shel Kaphan, o primeiro funcionário, trabalhou na empresa de 1994 a 1999: ajudou a escrever o primeiro site, o sistema de avaliações de produtos e contribuiu para o “1-Click”. Segundo o verbete, Bezos o descreveu como a pessoa mais importante da história da Amazon.com.',
      'Em 2006, a Amazon lançou a AWS, de computação em nuvem, fundada e liderada por Andy Jassy. Em julho de 2021, Bezos deixou o cargo de CEO e Jassy assumiu. No Brasil, o site abriu em dezembro de 2012, inicialmente com livros.',
    ],
    videos: [
      v(
        'ttU4V7i_mmo',
        'Elementar',
        'A História da Amazon - A História de Jeff Bezos - Histórias de Sucesso #2',
      ),
      v('UzGemfwaTT8', 'DW Documental', 'Amazon, Jeff Bezos y la colección de datos'),
    ],
    sources: ['kaphan', 'jassy', 'secAmazon'],
  },
  nvidia: {
    story: [
      'A Nvidia foi fundada em abril de 1993 por Jensen Huang, Chris Malachowsky e Curtis Priem para fabricar chips gráficos. O primeiro chip, o NV1, vendeu mal, e a empresa passou por dificuldades nos anos 1990.',
      'Abriu capital em janeiro de 1999 e lançou a GeForce 256, vendida como a primeira GPU (unidade de processamento gráfico). Em 2007, o CUDA permitiu usar GPUs para cálculos de uso geral, o que depois abriu caminho para a inteligência artificial.',
      'Em 2023, o valor de mercado passou de US$ 1 trilhão. Huang é CEO desde a fundação; Malachowsky segue como vice-presidente sênior de engenharia e operações, e Priem deixou a empresa em 2003.',
    ],
    videos: [v('luk1osEUiUI', 'UOL', 'Quem é Jensen Huang, presidente e CEO da Nvidia')],
    sources: ['malachowsky', 'priem', 'secNvidia'],
  },
  apple: {
    story: [
      'A Apple foi fundada em 1º de abril de 1976 por Steve Jobs, Steve Wozniak e Ronald Wayne, que cuidou da documentação da sociedade. Mike Markkula entrou como investidor-anjo e, quando a empresa foi incorporada, tinha 26% dela. As primeiras máquinas foram montadas na garagem da família de Jobs, em Los Altos. A abertura de capital foi em dezembro de 1980.',
      'Em 1985, Jobs deixou a empresa após uma disputa com a diretoria; o CEO era John Sculley, que ele próprio havia recrutado em 1983. Em 1997, a Apple comprou a NeXT, Jobs voltou, e a Microsoft investiu US$ 150 milhões na empresa. O iPhone foi apresentado em 2007.',
      'Jobs morreu em outubro de 2011. Tim Cook, que entrou em 1998 como vice-presidente sênior de operações, foi CEO de agosto de 2011 a 31 de agosto de 2026 e hoje é presidente do conselho. John Ternus é o CEO atual.',
    ],
    videos: [
      v('jru7YWoeBmk', 'Elementar', 'A História da Apple - Histórias de Sucesso #18'),
      v('s4pVFLUlx8g', 'Apple Explained', 'History of Steve Jobs (Full Documentary)'),
    ],
    sources: ['wozniak', 'wayne', 'markkula', 'secApple'],
  },
  google: {
    story: [
      'O Google nasceu do projeto de pesquisa de Larry Page e Sergey Brin, alunos de doutorado em Stanford, sobre como ordenar resultados de busca. A empresa foi constituída em setembro de 1998, numa garagem em Menlo Park. Susan Wojcicki, dona da garagem, virou a primeira gerente de marketing do Google e foi CEO do YouTube de 2014 a 2023.',
      'Eric Schmidt foi CEO de 2001 a 2011. A empresa abriu capital em agosto de 2004, comprou o Android em 2005 e o YouTube em 2006, por US$ 1,65 bilhão.',
      'Em 2015, o Google foi reorganizado sob a holding Alphabet, e Sundar Pichai passou a liderar o Google. Desde 2019, ele também é CEO da Alphabet; Page e Brin seguem como cofundadores e acionistas controladores.',
    ],
    videos: [
      v(
        'iy2Q9pLwcuE',
        'Canal Fora da Curva',
        'História do Google - Quem são Larry Page e Sergey Brin? - CFC',
      ),
      v('2FSE3TNFkJQ', 'TED', 'Sergey Brin and Larry Page: The genesis of Google'),
    ],
    sources: ['brin', 'schmidt', 'pichai', 'wojcicki', 'secAlphabet'],
  },
  meta: {
    story: [
      'O Facebook foi lançado em fevereiro de 2004, no dormitório da Universidade de Harvard, por Mark Zuckerberg com Eduardo Saverin, Dustin Moskovitz, Andrew McCollum e Chris Hughes. No começo, só estudantes universitários podiam usar.',
      'Hughes foi porta-voz da empresa até 2007. Moskovitz saiu em 2008 para criar a Asana. Saverin, brasileiro, virou investidor. Também em 2008, Sheryl Sandberg entrou como diretora de operações (COO), cargo em que ficou até 2022 e no qual cuidou do negócio de anúncios.',
      'A empresa abriu capital em maio de 2012 e comprou o Instagram no mesmo ano e o WhatsApp em 2014. Em outubro de 2021, passou a se chamar Meta.',
    ],
    videos: [
      v(
        'NK2FGqI31JU',
        'Breno Perrucho - Jovens de Negócios',
        'A Incrível História de Mark Zuckerberg - Histórias de Sucesso',
      ),
      v(
        'gdd2ifRM1oU',
        'Passo a Passo Empreendedor',
        'O CRIADOR DO FACEBOOK - A HISTÓRIA COMPLETA DE MARK ZUCKERBERG',
      ),
    ],
    sources: ['saverin', 'moskovitz', 'hughes', 'sandberg', 'secMeta'],
  },
  microsoft: {
    story: [
      'Bill Gates e Paul Allen, amigos de infância, fundaram a Microsoft em abril de 1975, em Albuquerque, no Novo México, para fornecer software para os primeiros microcomputadores. Gates deixou Harvard para tocar a empresa.',
      'Em 1981, o MS-DOS, licenciado para a IBM, passou a equipar o IBM PC. Como a Microsoft manteve o direito de oferecer o sistema a outros fabricantes, ele se espalhou. A abertura de capital foi em março de 1986.',
      'Gates deixou o cargo de CEO em 2000, e Steve Ballmer comandou a empresa até 2014. Satya Nadella é CEO desde fevereiro de 2014 e presidente do conselho desde 2021, com foco em nuvem. Allen morreu em outubro de 2018.',
    ],
    videos: [
      v(
        'Xjq0kljBZnY',
        'Jack Chapple',
        'The Story of Microsoft - How a Computer Club Took Over The World',
      ),
      v('rQUklkkNrTs', 'Circuito do Tempo', 'Documentário: A História de Bill Gates'),
    ],
    sources: ['allen', 'ballmer', 'nadella', 'secMicrosoft'],
  },
  netflix: {
    story: [
      'Reed Hastings e Marc Randolph fundaram a Netflix em agosto de 1997, em Scotts Valley, na Califórnia, para alugar DVDs pelo correio. Randolph foi o primeiro CEO; Hastings, que já havia criado e vendido a Pure Software, assumiu depois.',
      'A empresa abriu capital em maio de 2002 e lançou o streaming em 2007. Em 2011, chegou ao Brasil, e o plano de separar o serviço de DVDs (Qwikster) irritou assinantes e foi cancelado. Em 2013, estreou House of Cards, a primeira grande série original.',
      'Ted Sarandos, que cuidava de conteúdo, virou co-CEO em 2020. Hastings deixou o cargo de CEO em 2023.',
    ],
    videos: [
      v('uRfwKgm_hTM', 'TecMundo', 'A história da Netflix - TecMundo'),
      v('pMZPTnWpaWk', 'Netflix', 'The Story of Netflix | 25th Anniversary'),
    ],
    sources: ['randolph', 'sarandos', 'secNetflix'],
  },
  spotify: {
    story: [
      'Daniel Ek e Martin Lorentzon fundaram o Spotify em abril de 2006, em Estocolmo. Lorentzon já havia cofundado a empresa de publicidade online Tradedoubler. O serviço foi lançado na Europa em outubro de 2008.',
      'Chegou aos Estados Unidos em julho de 2011 e ao Brasil em maio de 2014. Em abril de 2018, estreou na Bolsa de Nova York por listagem direta, sem emitir ações novas.',
      'Segundo o verbete, em março de 2026 o serviço tinha mais de 788 milhões de usuários ativos por mês, dos quais 306 milhões pagantes. Ek é presidente executivo, e Alex Norström e Gustav Söderström são co-CEOs.',
    ],
    videos: [
      v(
        'fLHzEYuvufk',
        'This Week in Startups Clips',
        'How Spotify Was Founded | Daniel Ek (Spotify)',
      ),
      v('5iLbbuEecJU', 'Acquired', 'Spotify CEO Daniel Ek'),
    ],
    sources: ['lorentzon'],
  },
  airbnb: {
    story: [
      'Em 2007, Brian Chesky e Joe Gebbia, designers que dividiam um apartamento em São Francisco, alugaram colchões infláveis na sala durante uma conferência de design. Com Nathan Blecharczyk, engenheiro que foi o primeiro CTO, fundaram o AirBed & Breakfast em 2008.',
      'Em 2009, a empresa entrou na aceleradora Y Combinator. Em maio de 2020, na pandemia, demitiu cerca de 25% do quadro e, em dezembro, abriu capital na Nasdaq.',
      'Chesky segue como CEO. Gebbia integra o conselho, e Blecharczyk é diretor de estratégia (CSO).',
    ],
    videos: [
      v(
        'W608u6sBFpo',
        'Greylock',
        'Blitzscaling 18: Brian Chesky on Launching Airbnb and the Challenges of Scale',
      ),
      v(
        'V6h_EDcj12k',
        'Stanford Graduate School of Business',
        'Brian Chesky, Co-Founder and CEO of Airbnb: Designing a 10-star Experience',
      ),
    ],
    sources: ['gebbia', 'blecharczyk', 'secAirbnb'],
  },
  uber: {
    story: [
      'O Uber nasceu em março de 2009, em São Francisco, como UberCab, ideia de Garrett Camp, que ajudou a criar o StumbleUpon, e de Travis Kalanick.',
      'Chegou ao Brasil em 2014. Em junho de 2017, Kalanick renunciou ao cargo de CEO, sob pressão de investidores, e Dara Khosrowshahi, ex-CEO da Expedia, assumiu em agosto.',
      'A abertura de capital foi na Bolsa de Nova York, em maio de 2019.',
    ],
    videos: [
      v(
        'wDgCNCd7KzY',
        'Mango Research',
        'How Did Uber Start? The Birth of Travis Kalanick & Garrett Camp’s Uber',
      ),
      v(
        'xlizCFpy96g',
        'Fika',
        'Travis Kalanick - The history of Uber - Idea, Culture and Business Insights',
      ),
    ],
    sources: ['camp', 'khosrowshahi', 'secUber'],
  },
  openai: {
    story: [
      'A OpenAI foi criada em dezembro de 2015, em São Francisco, como laboratório de pesquisa sem fins lucrativos, por Sam Altman, Elon Musk, Greg Brockman, Ilya Sutskever e outros. Brockman deixou a Stripe, onde foi CTO, para cofundar a empresa, e também atuou como CTO da OpenAI. Sutskever é cientista de aprendizado de máquina e contribuiu para os modelos GPT.',
      'Em 2019, a empresa criou um braço com lucro limitado e recebeu US$ 1 bilhão da Microsoft. Em 30 de novembro de 2022, lançou o ChatGPT. Mira Murati foi diretora de tecnologia (CTO) de maio de 2022 a setembro de 2024.',
      'Em novembro de 2023, o conselho afastou Altman; Murati foi CEO interina por três dias, e Altman voltou ao cargo cinco dias depois. Hoje a OpenAI é uma empresa de benefício público (PBC), e Brockman é presidente.',
    ],
    videos: [
      v('oYhoNk269uw', 'Wayne Hu', 'Becoming Sam Altman: The OpenAI Story'),
      v('bj97voweOQM', 'Passo a Passo Empreendedor', 'QUEM É SAM ALTMAN? - O CEO DA OPEN AI'),
    ],
    sources: ['brockman', 'sutskever', 'murati'],
  },
  nubank: {
    story: [
      'O Nubank foi fundado em 2013, em São Paulo, por David Vélez, Cristina Junqueira e Edward Wible. Vélez, colombiano, vinha do mercado financeiro e de capital de risco. Cristina, engenheira, nasceu em Ribeirão Preto (SP).',
      'Em 2014, a empresa lançou o cartão de crédito roxo, controlado por aplicativo. Em 2018, recebeu um aporte que a avaliou em mais de US$ 1 bilhão, e virou unicórnio. Em dezembro de 2021, abriu capital na Bolsa de Nova York.',
      'Cristina Junqueira lidera hoje a operação nos Estados Unidos, e Vélez é CEO.',
    ],
    videos: [
      v('zNfT4bW2eH0', 'InvestNews BR', 'A ideia por trás do Nubank'),
      v('1lECGIl70DI', 'InvestNews BR', 'Como o Nubank saiu do papel'),
    ],
    sources: ['junqueira'],
  },
  'mercado-livre': {
    story: [
      'Em março de 1999, Marcos Galperin escreveu o plano de negócios do Mercado Livre enquanto terminava o MBA em Stanford e começou a montar a equipe. As operações na Argentina começaram em agosto de 1999.',
      'A versão brasileira entrou no ar ainda em 1999, com Stelleo Tolda na presidência da operação no Brasil. O Mercado Pago, de pagamentos, veio em 2003, e a abertura de capital, na Nasdaq, em agosto de 2007.',
      'Hoje a empresa é constituída nos Estados Unidos (Delaware), tem sede em Montevidéu, no Uruguai, e opera em vários países da América Latina.',
    ],
    videos: [
      v('GVpiU2YOm68', 'Elementar', 'A História do Mercado Livre - Histórias de Sucesso #20'),
      v(
        'EEUR4hY_e9k',
        'Filo News',
        'Marcos Galperín: de fundar Mercado Libre y Mercado Pago a ser el argentino más rico',
      ),
    ],
    sources: ['mlpt', 'secMl'],
  },
  magalu: {
    story: [
      'O Magazine Luiza começou em 1957, em Franca (SP), quando Luiza Trajano Donato e Pelegrino José Donato compraram a loja de presentes A Cristaleira.',
      'Luiza Helena Trajano, sobrinha da fundadora, liderou a empresa por décadas e hoje preside o conselho. A abertura de capital foi em 2011.',
      'Desde janeiro de 2016, o CEO é Frederico Trajano, filho de Luiza Helena e terceira geração da família à frente da empresa. Sua gestão é apontada como responsável pela transformação digital: hoje o Magalu é uma plataforma digital com pontos físicos.',
    ],
    videos: [
      v(
        'ZCZLxhiQAEs',
        'Passo a Passo Empreendedor',
        'A HISTÓRIA DE LUIZA HELENA TRAJANO - E DO MAGAZINE LUIZA',
      ),
      v(
        'wbIslkKNXvE',
        'Foras de Série',
        'A história da Luiza Trajano (Magazine Luiza) | Identidade FS #11',
      ),
    ],
    sources: ['magalupt', 'frederico'],
  },
  ambev: {
    story: [
      'A Ambev foi criada em 1º de julho de 1999 pela fusão de duas cervejarias centenárias: a Brahma, do Rio de Janeiro, e a Antarctica, de São Paulo.',
      'Em 1989, Jorge Paulo Lemann, Marcel Telles e Beto Sicupira, sócios do Banco Garantia, haviam comprado o controle da Brahma. Telles e Sicupira, ambos do Rio de Janeiro, seguem entre os empresários mais ricos do país.',
      'Em 2004, a Ambev se uniu à belga Interbrew e formou a InBev; em 2008, a InBev comprou a Anheuser-Busch e virou a AB InBev. Hoje a Ambev pertence à AB InBev.',
    ],
    videos: [
      v('wsSwhSDN5N0', 'exame', 'Conheça a história da Ambev, Companhia de Bebidas das Américas'),
      v(
        'vYOEPxFquUM',
        'Bastidores do Poder',
        'Como a Ambev se Tornou a Maior Cervejaria do Planeta?',
      ),
    ],
    sources: ['ambevpt', 'telles', 'sicupira'],
  },
  embraer: {
    story: [
      'A Embraer foi criada em agosto de 1969 pelo governo brasileiro, em São José dos Campos (SP), a partir de um projeto do Centro Técnico Aeroespacial. Ozires Silva, engenheiro formado no ITA que liderou o projeto do avião Bandeirante, foi o primeiro presidente.',
      'Nos anos 1990, a empresa passou por uma crise financeira e foi privatizada em dezembro de 1994. Em 2000, listou recibos de ações na Bolsa de Nova York.',
      'Hoje é a terceira maior fabricante de aviões comerciais do mundo, atrás de Airbus e Boeing, e líder no segmento de até 130 assentos, segundo a Wikipédia. O acordo com a Boeing, de 2018, foi encerrado em abril de 2020, e as empresas divergiram sobre os motivos.',
    ],
    videos: [
      v('Z2Mk4T02yxA', 'Embraer', 'O Voo do Impossível'),
      v('Cw5-0Mx4tx8', 'TecMundo', 'A história da Embraer – História da Tecnologia'),
    ],
    sources: ['embraerpt'],
  },
  natura: {
    story: [
      'A Natura foi criada em agosto de 1969 por Antônio Luiz Seabra, que abriu uma loja e uma pequena fábrica na Vila Mariana, em São Paulo. Guilherme Leal e Pedro Passos, tratados como cofundadores e hoje copresidentes do conselho, ajudaram a levar o negócio adiante.',
      'Em 1974, a empresa adotou a venda direta por consultoras como principal modelo de negócios. A abertura de capital foi em 2004.',
      'Em 2017, comprou a The Body Shop, da L’Oréal, por cerca de € 1 bilhão. Em 2020, comprou a Avon e formou o grupo Natura &Co, hoje presente em dezenas de países.',
    ],
    videos: [
      v(
        'vmKnMY0LOvc',
        'Endeavor Brasil',
        'Day1 | Luiz Seabra: o amor como força e a beleza como potência',
      ),
      v('KaKv1-lz-rE', 'Endeavor Brasil', 'Valores da Natura, Luiz Seabra'),
    ],
    sources: ['naturapt', 'leal', 'passos'],
  },
  ifood: {
    story: [
      'A história do iFood começou fora do mundo digital: em 1997, com a Disk Cook, um guia impresso de cardápios com uma central telefônica para receber pedidos. Em 15 de maio de 2011, Patrick Sigrist, Eduardo Baer, Guilherme Bonifácio e Felipe Fioravante fundaram o iFood.',
      'Entre 2011 e 2014, a empresa recebeu quatro rodadas de investimento. Em 2014, a Movile virou dona majoritária. Em novembro de 2018, anunciou um aporte de US$ 500 milhões e virou unicórnio.',
      'Hoje pertence à holandesa Prosus e à Movile e tem mais de 80% do mercado de delivery de comida no Brasil.',
    ],
    videos: [
      v('AFe4kzFrKng', 'Curioso Mercado', 'Como o IFood se tornou uma empresa de US$ 5,4 bilhões'),
      v('V8DrO9LumfA', 'Passo a Passo Empreendedor', 'A HISTÓRIA DO IFOOD'),
    ],
    sources: ['ifoodpt'],
  },
  picpay: {
    story: [
      'O PicPay foi criado em 2012 por empreendedores do Espírito Santo, em Vitória, para simplificar pagamentos pelo celular. Já oferecia transferências instantâneas e pagamentos por QR code antes do Pix, lançado pelo Banco Central em 2020.',
      'Em 2015, o Banco Original comprou uma participação, o que marcou a entrada do grupo J&F, da família Batista, no negócio; depois, a J&F passou a controlar a empresa. Em 2020, recebeu autorização do Banco Central, e em 2021 comprou o GuiaBolso.',
      'Em 28 de janeiro de 2026, fez a oferta inicial de ações na Nasdaq (código PICS), captando US$ 435 milhões, a primeira de uma empresa brasileira nos EUA desde a do Nubank, em 2021. Desde 2024, Eduardo Chedid é o CEO.',
    ],
    videos: [
      v(
        '5a0FnYcO3Rw',
        'Passo a Passo Empreendedor',
        'MUITO MAIS QUE DINHEIRO - A HISTÓRIA DO PICPAY',
      ),
      v('d_MMnhsFgVE', 'Raphael H. Alves', 'A HISTÓRIA COMPLETA DA MARCA PICPAY'),
    ],
    sources: ['picpaypt'],
  },
  stone: {
    story: [
      'André Street e Eduardo Pontes fundaram a Stone motivados pelo fim da exclusividade das maquininhas de cartão no Brasil. A empresa passou dois anos se preparando, com licenças das bandeiras Visa e Mastercard, e entrou em operação em 2014.',
      'Em 2016, comprou a Elavon do Brasil, quarta maior adquirente do país. Em outubro de 2018, abriu capital na Nasdaq.',
      'Em 2020, comprou a Linx por R$ 6,4 bilhões e passou de 15 mil funcionários. Em 2022, a empresa comemorou 10 anos de história.',
    ],
    videos: [
      v(
        'eUTuXTN0uvg',
        'Stanford Graduate School of Business',
        'Andre Street, Chairman and Co-founder, Stone',
      ),
      v(
        'W40fecDwhpA',
        'InfoMoney',
        'Guilherme Benchimol, da XP, e André Street, da Stone, contam como suas empresas começaram',
      ),
    ],
    sources: ['stonept'],
  },
  quintoandar: {
    story: [
      'O QuintoAndar foi fundado no início de 2013 por Gabriel Braga e André Penha, que é cofundador e diretor de tecnologia (CTO). Os dois se conheceram num MBA em Stanford e passaram os dois primeiros anos em Campinas (SP), testando o modelo, antes de chegar a São Paulo.',
      'No aluguel, a empresa dispensa fiador, seguro-fiança e depósito caução, e envia um fotógrafo ao imóvel para criar o anúncio. As visitas são agendadas pelo aplicativo e acompanhadas por corretores.',
      'Em 2019, uma rodada liderada pelo SoftBank a colocou entre os unicórnios. Hoje está presente em mais de 70 cidades brasileiras.',
    ],
    videos: [
      v(
        'HGuqVOChuhU',
        'Remessa Online',
        'André Penha, Cofundador e CTO do QuintoAndar | Remessa Talks',
      ),
      v('TlGasqpuzNE', 'The J Curve Podcast', 'Andre Penha (QuintoAndar, IBBX)'),
    ],
    sources: ['quintoandarpt', 'ytPenha'],
  },
  '99': {
    story: [
      'A 99 foi fundada em 2012, em São Paulo, por Paulo Veras, Renato Freitas e Ariel Lambrecht, com o nome 99 Táxi: um aplicativo que conectava taxistas e passageiros.',
      'Em agosto de 2016, lançou o 99POP, para concorrer com o Uber, com motoristas comuns. Em janeiro de 2017, recebeu aporte da chinesa Didi Chuxing e, em maio, de US$ 100 milhões do fundo do SoftBank.',
      'Em janeiro de 2018, foi comprada pela Didi, em negócio estimado em US$ 1 bilhão, e virou o primeiro unicórnio do Brasil.',
    ],
    videos: [
      v('RRxwITmZGNY', 'TecMundo', 'A história da 99 – História da Tecnologia'),
      v(
        'bbEofCMCQ1c',
        'Darwin Startups',
        '#14 A trajetória da 99, o primeiro unicórnio brasileiro - Renato Freitas',
      ),
    ],
    sources: ['n99pt'],
  },
  vale: {
    story: [
      'A Companhia Vale do Rio Doce foi criada em junho de 1942, no governo de Getúlio Vargas, para explorar as minas de ferro da região de Itabira, em Minas Gerais.',
      'Eliezer Batista presidiu a empresa duas vezes e ficou conhecido pelo Projeto Grande Carajás. A privatização foi em maio de 1997. Entre 2001 e 2011, Roger Agnelli foi presidente, e as ações da mineradora se valorizaram 1.583% no período.',
      'Em 2009, a marca e o nome passaram a ser apenas Vale. Em 2019, o rompimento da barragem de Brumadinho (MG) deixou 270 mortos.',
    ],
    videos: [
      v(
        '04J79SeJ2tc',
        'Histórias Empreendedoras',
        'A MAIOR EMPRESA DO BRASIL | A HISTÓRIA DA VALE',
      ),
      v('h6sO4Sz8Dqg', 'MRT News', 'Você conhece a história da Vale?'),
    ],
    sources: ['valept', 'eliezer', 'agnelli'],
  },
  alibaba: {
    story: [
      'A Alibaba.com foi fundada em 28 de junho de 1999, em Hangzhou, na China, por Jack Ma e 17 amigos e alunos, no apartamento dele. O nome vem do personagem Ali Babá, de As Mil e Uma Noites, por ser conhecido no mundo todo. Em outubro de 1999, recebeu US$ 25 milhões de Investor AB, Goldman Sachs e SoftBank e passou a dar lucro em 2002.',
      'Em 2003, quando o eBay anunciou a entrada na China, Ma criou o Taobao, que oferecia verificação por terceiros e a maioria dos serviços de graça, e que passou o eBay em 2007. Em 2004, a empresa lançou o Alipay; antes dele, o pagamento por terceiros era uma zona cinzenta na lei chinesa. Em 2005, o Yahoo! comprou 40% da empresa por US$ 1 bilhão, e em 2009 nasceu a Alibaba Cloud.',
      'A oferta inicial de ações, em setembro de 2014, levantou US$ 25 bilhões e foi a maior da história até então, segundo a Wikipédia. Ma deixou o cargo de CEO em 2013; em 2023, Eddie Wu virou CEO e Joseph Tsai, presidente do conselho.',
    ],
    videos: [
      v(
        'fWl7ZhxSQxE',
        'Passo a Passo Empreendedor',
        'A HISTÓRIA COMPLETA DE JACK MA - FUNDADOR DO ALIBABA - ALIEXPRESS',
      ),
      v('M2vCGALR3aY', 'Business Insights', 'How Jack Ma Created Alibaba? (Full Documentary)'),
    ],
    sources: ['jackma', 'tsai', 'dzhang', 'ewu', 'secAlibaba'],
  },
  nike: {
    story: [
      'A Nike nasceu como Blue Ribbon Sports, em 25 de janeiro de 1964, em Eugene (Oregon), criada pelo corredor da Universidade do Oregon Phil Knight e por seu treinador, Bill Bowerman. No começo, era distribuidora dos tênis japoneses Onitsuka Tiger, e a maior parte das vendas era feita em competições de atletismo, a partir do carro de Knight. No primeiro ano, vendeu 1.300 pares e faturou US$ 8 mil.',
      'Em 1971, Bowerman usou o ferro de waffle da esposa para criar uma sola de borracha que agarrasse sem os pinos. Ainda em 1971, a relação com a Onitsuka Tiger azedou, e, em 1972, terminou. O corredor Jeff Johnson ajudou no marketing e é creditado pelo nome “Nike”, enquanto o Swoosh, desenhado por Carolyn Davidson, foi usado pela primeira vez em 18 de junho de 1971.',
      'Em 1977, a primeira propaganda de marca, “There is no finish line”, não mostrava nenhum produto. Em 1980, a Nike tinha 50% do mercado americano de tênis esportivos e abriu o capital em dezembro. Segundo a Wikipédia, o CEO atual é Elliott Hill, que lidera um plano de reestruturação.',
    ],
    videos: [
      v(
        'Gi7Vy_2B_D8',
        'Business Casual',
        'The Rise of Nike: How One Man Built a Billion-Dollar Brand',
      ),
      v('PvIP283B7KQ', 'Thiago Dani', 'A HISTÓRIA DA NIKE | Fundador Phil Knight'),
    ],
    sources: ['bowerman', 'pknight', 'davidson', 'secNike'],
  },
  walmart: {
    story: [
      'Em 1945, Sam Walton, ex-funcionário da J. C. Penney, comprou uma filial da Ben Franklin. Apostou em preço baixo e volume maior de vendas, e, no primeiro ano, as vendas subiram 45%. Em 2 de julho de 1962, ele abriu a primeira loja Wal-Mart Discount City, em Rogers (Arkansas), inspirada em lojas de desconto que visitou, e deu à rede um nome derivado do FedMart, de Sol Price.',
      'A empresa foi constituída em 31 de outubro de 1969 e abriu o capital em 1º de outubro de 1970. Em 1975, já tinha 125 lojas e 7.500 funcionários. Em 1987, eram 1.198 lojas, US$ 15,9 bilhões em vendas e 200 mil funcionários. Walton deixou o cargo de CEO em 1988, e David Glass o substituiu.',
      'A rede entrou na América do Sul em 1995, com lojas na Argentina e no Brasil, e na Europa em 1999, ao comprar a Asda, do Reino Unido. É controlada pela família Walton e, segundo a Wikipédia, em fevereiro de 2026 tornou-se a primeira varejista tradicional avaliada em mais de US$ 1 trilhão.',
    ],
    videos: [
      v('D5xKm8tf9Ks', 'Walmart', 'Walmart History 1950-1990'),
      v(
        '8GIUpvTjra0',
        'Passo a Passo Empreendedor',
        'A HISTÓRIA DE SAM WALTON - O BILIONÁRIO CRIADOR DO WAL-MART',
      ),
    ],
    sources: ['swalton', 'bwalton', 'dglass', 'mcmillon', 'secWalmart'],
  },
  intel: {
    story: [
      'A Intel foi constituída em 18 de julho de 1968, em Mountain View (Califórnia), por Gordon Moore, químico, Robert Noyce, físico e coinventor do circuito integrado, e pelo investidor Arthur Rock. Moore e Noyce haviam saído da Fairchild Semiconductor, onde estavam entre os “oito traidores”. A empresa começou com o nome NM Electronics e, antes do fim do mês, virou Intel (“Integrated Electronics”).',
      'O objetivo dos fundadores era o mercado de memórias, que se previa substituir as memórias de núcleo magnético. O primeiro produto, em 1969, foi uma memória SRAM de 64 bits. Em 1971, a Intel criou o primeiro microprocessador comercial, o 4004, mas só depois do sucesso do PC, nos anos 1980, os microprocessadores viraram o negócio principal. Moore passou o cargo de CEO a Andy Grove em 1987.',
      'Com a campanha Intel Inside, de 1991, a marca virou conhecida do consumidor. Em 2005, a Apple anunciou que passaria a usar processadores x86 da Intel. Nos últimos anos, a empresa enfrentou dificuldades: em dezembro de 2024, o CEO Pat Gelsinger deixou o cargo.',
    ],
    videos: [
      v('FrNmUpG9qCA', 'TecMundo', 'A história da Intel - TecMundo'),
      v('JrbrPyZcdyw', 'Passo a Passo Empreendedor', 'A HISTÓRIA DA INTEL'),
    ],
    sources: ['noyce', 'moore', 'grove', 'rock', 'secIntel'],
  },
  salesforce: {
    story: [
      'A Salesforce foi fundada em 8 de março de 1999 por Marc Benioff, ex-executivo da Oracle, com Parker Harris, Dave Moellenhoff e Frank Dominguez, como empresa de software como serviço. O primeiro protótipo foi lançado em novembro de 1999, e entre os primeiros investidores estavam Larry Ellison, da Oracle, e Halsey Minor, da CNET.',
      'O estouro da bolha da internet, no início dos anos 2000, atingiu a empresa, que demitiu 20% do quadro. Ainda assim, ela se manteve e ficou conhecida pela campanha “o fim do software”. Em junho de 2004, abriu o capital na Bolsa de Nova York, captando US$ 110 milhões; em 2009, passou de US$ 1 bilhão de receita anual.',
      'Em 2019, comprou o Tableau por US$ 15,7 bilhões. Em 2020, entrou no índice Dow Jones, e, em 2021, Bret Taylor foi nomeado co-CEO ao lado de Benioff, saindo no início de 2023. Hoje, a empresa também desenvolve software para produtos de inteligência artificial.',
    ],
    videos: [
      v(
        'gEj9u0M8cLg',
        'How It Happened',
        'The Story of Salesforce. How Marc Benioff Built The Best CRM',
      ),
      v('_Sa7Uf3r2jI', 'The Market is Open', 'The Rise of Salesforce (Behind the Cloud Giant)'),
    ],
    sources: ['benioff', 'secSalesforce'],
  },
  stripe: {
    story: [
      'Os irmãos irlandeses John e Patrick Collison fundaram a Stripe em 2010, em Palo Alto (Califórnia). Em 2011, a empresa recebeu US$ 2 milhões em investimento, de nomes como Elon Musk, Peter Thiel, Liam Casey e dos fundos Sequoia Capital, Andreessen Horowitz e SV Angel. A empresa oferece software e interfaces (APIs) de pagamento para sites e aplicativos.',
      'Em 2012, mudou-se de Palo Alto para San Francisco; em março de 2013, fez a primeira aquisição, o aplicativo de chat Kickoff. Em 2022, o valor da empresa nas ofertas internas caiu de US$ 95 bilhões para US$ 74 bilhões, e, em novembro, anunciou a demissão de cerca de 14% do quadro.',
      'Entre 2022 e 2023, anunciou grandes clientes como Airbnb, Amazon, Microsoft e Uber, e, em março de 2023, a OpenAI anunciou que trabalharia com a Stripe para comercializar a tecnologia de IA generativa. Em fevereiro de 2026, uma oferta a funcionários e acionistas avaliou a Stripe em US$ 159 bilhões. Patrick é CEO e John, presidente.',
    ],
    videos: [
      v('s2UBVtqhmEc', 'Business Casual', 'How Stripe Built A $35 Billion Company'),
      v('PPXIL4vbLfs', 'TBPN', 'How We Built a $159B Company as Brothers'),
    ],
    sources: ['pcollison', 'jcollison'],
  },
  xp: {
    story: [
      'Em 2001, Guilherme Benchimol e Marcelo Maisonnave criaram a XP Investimentos CCTVM S.A., em Porto Alegre, como empresa de agentes de investimentos independentes. Em 2005, nasceu a XP Resource Management, de gestão de recursos, e, em 2007, a incorporação da Americainvest fez da XP uma corretora.',
      'A expansão veio em grande parte por compras: em 2011, a Interfloat, a Senso e a InfoMoney; em 2012, a união com a Prime Corretora; em 2014, a Clear, por US$ 90 milhões; e, em 2016, a Rico.',
      'Em julho de 2017, o Itaú Unibanco anunciou a compra de 49,9% da XP por R$ 5,7 bilhões. Em janeiro de 2022, a XP comprou o Banco Modal por R$ 3 bilhões. Hoje atende clientes no Brasil, com escritórios em outras cidades do mundo.',
    ],
    videos: [
      v('yqLDsxFtDnc', 'XP', '#PorDentroDaXP - Nossa história, por Guilherme Benchimol'),
      v(
        'sYVdTJ2w1B8',
        'Passo a Passo Empreendedor',
        'ELE É O FUNDADOR DA XP INVESTIMENTOS - A HISTÓRIA DE GUILHERME BENCHIMOL E DA XP INVESTIMENTOS',
      ),
    ],
    sources: [],
  },
  weg: {
    story: [
      'A WEG foi fundada em 16 de setembro de 1961, em Jaraguá do Sul (SC), como Eletromotores Jaraguá, por três sócios descendentes de imigrantes alemães: o eletricista Werner Ricardo Voigt, o administrador Eggon João da Silva e o mecânico Geraldo Werninghaus. O nome atual, WEG, vem das iniciais dos prenomes dos três.',
      'Em 1968, criou o Centroweg para formar aprendizes, já que a região não tinha ensino técnico. Em 1970, começou a exportar; em 1971, abriu o capital na bolsa de São Paulo; e, em 1975, chegou a um milhão de motores fabricados. Nos anos 1980, diversificou: transformadores, automação, tintas e vernizes.',
      'A partir dos anos 1990, instalou filiais e comprou fábricas no exterior. Em 2024, concluiu a compra dos negócios de motores industriais e geradores da Regal Rexnord. Em 2025, a receita líquida superou R$ 40 bilhões pela primeira vez, com cerca de 60% vindos do exterior.',
    ],
    videos: [
      v('QPjFCE0nsQY', 'Curioso Mercado', 'WEG  - A gigante brasileira que conquistou o mundo'),
      v(
        'V8dUaXo7cII',
        'Fatos Desconhecidos',
        'WEG: Seria a Tesla do Brasil? Conheça a história da empresa brasileira',
      ),
    ],
    sources: ['voigt', 'eggon', 'werninghaus'],
  },
  azul: {
    story: [
      'David Neeleman, brasileiro criado nos Estados Unidos, afastado da presidência da JetBlue, a empresa que ele mesmo fundou, anunciou em março de 2008 que criaria uma nova companhia aérea de baixo custo no Brasil. Mesmo sem nome definido, a empresa já tinha encomenda de 36 jatos Embraer E-195, em contrato estimado em US$ 3 bilhões.',
      'Para escolher o nome, Neeleman abriu um site de sugestões, que reuniu quase 110 mil usuários. “Azul” foi escolhido, embora “Samba” tivesse mais votos. Em 7 de novembro de 2008, a Anac concedeu a homologação, e o primeiro voo foi em 15 de dezembro, de Campinas a Salvador e, depois, a Porto Alegre.',
      'Em 2012, a Azul anunciou a fusão com a Trip, aprovada pela Anac em novembro e pelo Cade em março de 2013. Em julho de 2020, foi eleita a melhor companhia aérea do mundo pelo TripAdvisor. Em 2024, tinha cerca de 15.400 funcionários.',
    ],
    videos: [
      v(
        'joXvgkOxUUM',
        'Azul Linhas Aéreas Brasileiras',
        '2008: Nasce uma nova companhia aérea - Episódio 1 de 10',
      ),
      v(
        'GzUiroeslGQ',
        'Histórias Empreendedoras',
        'A MELHOR COMPANHIA AÉREA DO MUNDO? - A HISTÓRIA DA AZUL LINHAS AÉREAS',
      ),
    ],
    sources: ['neeleman', 'janot', 'beting'],
  },
  localiza: {
    story: [
      'A Localiza foi fundada em 1973, na época do primeiro choque do petróleo, com seis fuscas usados comprados a crédito, em Belo Horizonte. Em 1985, adotou o franchising como resposta à crise da dívida externa de 1983, o que fortaleceu a marca e ampliou sua presença.',
      'A empresa passou a vender os carros seminovos diretamente ao consumidor final, o que reduziu o custo de depreciação e gerou receita para renovar a frota. Em 1997, o fundo americano DLJ Merchant Banking tornou-se sócio, e, em 20 de maio de 2005, a Localiza abriu o capital, captando cerca de R$ 284 milhões.',
      'Em 2020, anunciou a fusão com a Unidas, aprovada com restrições pelo Cade em dezembro de 2021 e oficializada em julho de 2022. Em dezembro de 2022, passou a se chamar Localiza&Co. Hoje opera cerca de 950 agências e pontos de venda em 366 cidades brasileiras e em outros países da América do Sul.',
    ],
    videos: [
      v(
        'nsbhWonQ74A',
        'Curioso Mercado',
        'De seis Fuscas a um império bilionário: a história completa da Localiza',
      ),
      v(
        'ZNbLOD39nMs',
        'Itatiaia',
        'CONHEÇA A TRAJETÓRIA DA EMPRESA DE BH QUE COMEÇOU COM SEIS FUSCAS',
      ),
    ],
    sources: [],
  },
  nintendo: {
    story: [
      'A Nintendo foi fundada em 23 de setembro de 1889, em Kyoto, por Fusajiro Yamauchi, para produzir cartas de baralho japonesas, em especial as hanafuda ("cartas de flores"). Para atender a clientes com menos dinheiro, a empresa chegou a fabricar uma linha mais barata, a Tengu, e vendia também em outras cidades, como Osaka.',
      'Hiroshi Yamauchi, bisneto do fundador, assumiu a presidência em 1949 e a manteve até 2002. Sob sua gestão a empresa abriu capital, passou pelos brinquedos nos anos 1960 e investiu em pesquisa e desenvolvimento. O primeiro console, o Color TV-Game, saiu em 1977; Donkey Kong, de Shigeru Miyamoto, em 1981; e o NES chegou à América do Norte em 1985, com Super Mario Bros.',
      'Depois vieram o Game Boy (1989), o Wii (2006), o Switch (2017) e o Switch 2 (2025). Nem tudo deu certo: o Virtual Boy, de 1995, foi descontinuado em 1996 com cerca de 770 mil unidades vendidas, o menor número entre os consoles da empresa.',
    ],
    videos: [
      v('mSxVEQV11ck', 'ThatGuyGlen', 'How One Person Started Nintendo in 1889'),
      v('K3vNe441USo', 'Geek Origins', 'Nintendo: The Playing Card Company That Conquered Gaming'),
    ],
  },
  nokia: {
    story: [
      'A Nokia nasceu em 1865, quando o engenheiro de minas Fredrik Idestam abriu uma fábrica de celulose perto de Tampere, na Finlândia, então parte do Império Russo. Em 1871, com o amigo Leo Mechelin, criou a Nokia Ab, nome tirado de um segundo moinho. Em 1967, a Nokia se fundiu com uma fábrica de cabos e outra de borracha, e o grupo passou a atuar em florestas, cabos, borracha e eletrônica.',
      'Em janeiro de 1992, Jorma Ollila assumiu como CEO, depois de comandar a área de celulares desde 1990 e aconselhar contra vendê-la. Ele decidiu voltar a empresa para as telecomunicações. Em novembro de 1992 chegou o Nokia 1011, o primeiro celular GSM comercial, e em 1998 a Nokia passou a Motorola e virou a marca mais vendida do mundo, posição que manteve por cerca de uma década.',
      'Nos anos 2000 a participação de mercado caiu. Em 2010, Stephen Elop foi nomeado CEO, e em 2014 a Microsoft comprou a divisão de celulares. A Nokia passou a focar em infraestrutura de redes e licenciamento de patentes; desde 2016, a marca Nokia volta aos celulares por licença à HMD.',
    ],
    videos: [
      v('mYfCnlTwHrI', 'Ruínas Industriais', 'A Ascensão e Queda da Nokia'),
      v('tbM5SPh7_gs', 'TecMundo', 'A história ATUALIZADA da Nokia – História da Tecnologia'),
    ],
  },
  inditex: {
    story: [
      'No começo dos anos 1960, Amancio Ortega trabalhava para um camiseiro de A Coruña, na Galícia, e passou a desenhar roupas. Com a mulher, Rosalía Mera, fazia peças em casa; depois abriu uma pequena fábrica e vendia a clientes, inclusive ao antigo patrão. A primeira loja Zara abriu em 1975, e a empresa foi constituída no ano seguinte.',
      'No fim dos anos 1970, Ortega contratou o professor José María Castellano para desenvolver a capacidade de computação. Castellano, que virou CEO em 1984, desenhou o sistema que reduziu o tempo entre desenho, produção e loja. A holding Inditex foi criada em 1985, a primeira Zara no exterior abriu em Porto (Portugal), em 1988, e a empresa abriu capital em 2001, na Bolsa de Madri.',
      'Pablo Isla foi CEO de 2005 a 2022. Em 2011, Ortega deixou a vice-presidência. Hoje a Inditex tem mais de 7.200 lojas em 93 mercados, segundo a Wikipédia, e é apontada como a maior empresa de moda rápida do mundo por receita.',
    ],
    videos: [
      v('2Uqp45OkGU0', 'Rankia', 'La historia de Amancio Ortega e INDITEX: de Cero a Zara'),
      v('7wMjJeZWTKQ', 'Pablo Ordorica', 'A HISTÓRIA de AMANCIO ORTEGA e o SUCESSO da ZARA'),
    ],
    sources: ['ortega'],
  },
  moderna: {
    story: [
      'A Moderna foi fundada em 2010 por Derrick Rossi, Timothy Springer, Kenneth Chien, Robert Langer e Noubar Afeyan. Em 2011, Stéphane Bancel, que dirigia a francesa bioMérieux, foi nomeado CEO. Entre 2011 e 2017 a empresa levantou US$ 2 bilhões em capital de risco, antes de ter um produto à venda.',
      'Em 2013, fez parceria com a AstraZeneca e recebeu US$ 25 milhões da Darpa, agência de pesquisa do governo dos EUA, para um programa de vacina de mRNA contra ameaças contagiosas. Em dezembro de 2018, abriu capital na Nasdaq, na maior oferta inicial de uma empresa de biotecnologia até então.',
      'Em 2020, a vacina contra a Covid-19 (mRNA-1273) recebeu autorização de emergência nos EUA em dezembro; a empresa havia recebido US$ 955 milhões da Operação Warp Speed. Em 2022 veio a aprovação plena do Spikevax. Hoje a Moderna vende também vacinas contra o vírus sincicial respiratório (mResvia) e contra a gripe (Mflusiva).',
    ],
    videos: [
      v(
        'HT6ukBZe10w',
        'CNBC Television',
        'Moderna CEO Stéphane Bancel e Dr. Li sobre vacina contra câncer de pele',
      ),
      v('EYR5wE0q06s', 'Morgan Stanley', 'Moderna CEO Stéphane Bancel: Omicron and mRNA Tech'),
    ],
  },
  itau: {
    story: [
      'A história do Itaú começa em 30 de dezembro de 1943, com a fundação do Banco Central de Crédito por Alfredo Egydio de Souza Aranha; em 1952 o nome passou a Banco Federal de Crédito. Em 1944, em Itaú de Minas, José Balbino Siqueira, Jorge Dias de Oliva e Joaquim Mário de Souza Meirelles fundaram o Banco Itaú propriamente dito. Os dois se uniram em 1964.',
      'Seguiram-se aquisições e fusões: em 1966 o Banco Sul Americano do Brasil, e em 1969 o Banco da América, que fez do Itaú América o sétimo maior banco da época, com 274 agências. Em 1973 o nome virou apenas Banco Itaú, com um logotipo parecido com o atual; "itaú", em tupi-guarani, significa pedra escura.',
      'Em 4 de novembro de 2008, Itaú e Unibanco anunciaram a fusão. O Cade aprovou em 2010, e a marca Unibanco foi extinta aos poucos. O Itaú Unibanco é hoje o maior banco privado do Brasil e o maior conglomerado financeiro do hemisfério sul, segundo a Wikipédia.',
    ],
    videos: [
      v('2PyELsBod4c', 'Curioso Mercado', 'A família Moreira Salles e o Unibanco | Parte 1'),
      v('_tBsO6mVy94', 'Curioso Mercado', 'A família Setubal e o Itaú | Parte 2'),
    ],
  },
  petrobras: {
    story: [
      'Entre as décadas de 1940 e 1960, o petróleo foi um dos temas mais debatidos do país. Um lado defendia abrir o setor à iniciativa privada, nacional e estrangeira; o outro, o monopólio estatal. A campanha "O petróleo é nosso!" mobilizou a população e, em 3 de outubro de 1953, a Lei nº 2.004, sancionada por Getúlio Vargas, criou a Petrobras e o monopólio.',
      'Nos primeiros anos, a empresa se frustrou com descobertas que pareciam promissoras, como a de Nova Olinda do Norte, em 1955. O Relatório Link, de 1960, concluiu que a busca na Amazônia tinha poucas perspectivas e sugeriu concentrar as pesquisas no litoral. A Refinaria de Duque de Caxias foi inaugurada em 1961, e subsidiárias como a Petroquisa (1967) e a BR Distribuidora (1971) vieram depois.',
      'O monopólio acabou com a Lei nº 9.478, de 1997. Em 2007, a empresa anunciou a descoberta de Tupi, na Bacia de Santos, e em 2010 fez a maior capitalização em bolsa da história até então, de US$ 72,8 bilhões. Em dezembro de 2017, o pré-sal respondeu por 50,7% do petróleo e gás extraídos no país, segundo a ANP.',
    ],
    videos: [
      v('JZ7RLOeS2fk', 'Meteoro Brasil', 'A HISTÓRIA DA PETROBRAS'),
      v(
        'Wg_2FWQc62Q',
        'Petrobras',
        'Petrobras 60 anos | Episódio 1: Trabalhar e aprender ao mesmo tempo',
      ),
    ],
  },
  gol: {
    story: [
      'A Gol foi fundada em 1º de agosto de 2000, como GOL Transportes Aéreos Ltda., e recebeu a autorização do Departamento de Aviação Civil em 8 de dezembro daquele ano. A estreia ao público foi em 5 de janeiro de 2001, num evento em São Paulo com o presidente Constantino de Oliveira Júnior, e o primeiro voo comercial saiu de Brasília para Congonhas em 15 de janeiro.',
      'Em 2004, a empresa iniciou os voos internacionais, para Buenos Aires, e depois Santiago (2006) e Lima (2007). Em 29 de setembro de 2006, um Boeing 737 da Gol colidiu com um Embraer Legacy 600; 2007 foi o único ano em que a companhia fechou no vermelho, por causa da crise do setor e do acidente. Em março de 2007, comprou a marca Varig, falida, por cerca de US$ 275 milhões.',
      'Em 25 de janeiro de 2024, pediu recuperação judicial nos EUA, pelo Chapter 11, num tribunal de Nova York. A saída do processo foi concluída em junho de 2025, e hoje a Gol integra o grupo Abra, ao lado da avianca e da Sky Airline, segundo a Wikipédia.',
    ],
    videos: [
      v(
        'fvTElW42qWA',
        'Passo a Passo Empreendedor',
        'A ASCENSÃO DA GOL LINHAS AÉREAS - COMO FOI A CRIAÇÃO DA GOL?',
      ),
      v('9KzNjnFxR3A', 'Coisas de Piloto', 'GOL 20 ANOS - A HISTÓRIA QUE POUCOS CONHECEM!'),
    ],
  },
  renner: {
    story: [
      'A família Renner morava em São Sebastião do Caí e, em Porto Alegre, Antônio Jacob Renner abriu uma fábrica no bairro Navegantes, que produzia capas de lã para homens. O grupo diversificou e plantou linho, matéria-prima de roupas masculinas, o que inspirou o primeiro conceito da empresa: "Renner, a boa roupa, ponto a ponto". Em 1922 abriu o primeiro posto de venda da fábrica.',
      'As lojas evoluíram para o formato de loja de departamentos, e em 1945 foi inaugurada a Loja Otávio Rocha. Em 1965, o Grupo A.J. Renner decidiu separar suas empresas e criou a companhia Lojas Renner, que abriu capital em 1967. Em 1990, passou por uma reestruturação e virou uma loja de departamentos especializada em moda; entre 1991 e 1998 passou de oito para 21 lojas.',
      'Em 1998 a J.C. Penney Brazil adquiriu o controle, e em 2005 vendeu a participação por meio de oferta pública na bolsa brasileira. Em 2017 abriu a primeira operação no exterior, no Uruguai. Hoje, segundo a Wikipédia, tem mais de 700 lojas, contando as marcas Camicado, Youcom e Ashua.',
    ],
    videos: [
      v(
        'd6Ycm9KW8L4',
        'Curioso Mercado',
        'Do Império Industrial às Lojas Renner — O Legado de A.J. Renner',
      ),
      v('nRDau6S_wsw', 'Passo a Passo Empreendedor', 'A HISTÓRIA DAS LOJAS RENNER'),
    ],
  },
  hotmart: {
    story: [
      'A ideia da Hotmart surgiu em 2007, quando João Pedro Resende escreveu um ebook e procurou a melhor alternativa para divulgá-lo. Ele se associou a Mateus Bicalho e, juntos, criaram a plataforma. Segundo Resende, quatro meses depois do lançamento, em abril de 2011, a Hotmart venceu o concurso “Sua Ideia Vale 1 Milhão”, do Buscapé; a Wikipédia data a vitória em 2010.',
      'O modelo se baseia na venda de produtos digitais, como cursos online, ebooks, audiolivros e podcasts, numa rede de afiliados. A plataforma tem quatro tipos de cliente: produtor, coprodutor, afiliado e comprador, e permite começar até como afiliado, sem investir dinheiro, segundo a Wikipédia.',
      'Começou no Brasil e depois chegou a Colômbia, Espanha, México, Países Baixos, Estados Unidos, França e Reino Unido. Em 2020 comprou a Teachable e, em 2021, segundo a fonte, passava de 26 milhões de usuários.',
    ],
    videos: [
      v(
        'Z7unlYoP6TI',
        'Hotmart',
        'JOÃO PEDRO RESENDE: A história e as Reflexões do FUNDADOR e CEO da HOTMART',
      ),
      v(
        'DnlZiEG3_Hg',
        'Hotmart',
        'Neil Patel - entrevista com João Pedro Resende (cofundador e CEO da Hotmart)',
      ),
    ],
  },
  'coca-cola': {
    story: [
      'Em 1885, em Columbus (Geórgia), o ex-coronel John Pemberton, ferido na Guerra Civil e dependente de morfina, registrou o French Wine Coca, um tônico para os nervos com vinho, coca e noz de cola. Em 1886, quando Atlanta e o condado de Fulton aprovaram a lei seca, ele criou uma versão sem álcool: a Coca-Cola, vendida como “a bebida da temperança” e como remédio. A primeira venda foi na Jacob’s Pharmacy, em Atlanta, em 8 de maio de 1886, a 5 centavos o copo.',
      'Pemberton morreu em 16 de agosto de 1888. Asa Candler, farmacêutico de Atlanta, já tinha comprado parte da fórmula e, em 30 de agosto de 1888, passou a ser o único dono. Candler chegou a vender uma versão sob os nomes “Yum Yum” e “Koke”, que não pegaram. Em 1892 abriu a Coca-Cola Company, a atual, e montou fábricas de xarope pelo país.',
      'O engarrafamento começou em Vicksburg (Mississippi), em 1894. Em 1899, dois empresários de Chattanooga receberam de Candler o direito de engarrafar a bebida por US$ 1; o contrato, sem prazo, manteve o preço de 5 centavos até 1959. Em 1919, um grupo liderado por Ernest Woodruff comprou a empresa por US$ 25 milhões, e em 1923 seu filho, Robert Woodruff, virou presidente e levou a marca ao resto do mundo. Em 1985, a troca da fórmula pela New Coke provocou revolta, e a fórmula antiga voltou três meses depois.',
    ],
    videos: [
      v(
        'LiLHJ9NWpDQ',
        'Memorial Criativo',
        'COCA-COLA - A História Completa do Refrigerante que Viciou o Mundo',
      ),
      v('ssQ3p_kPKho', 'Built On One System', 'The ENTIRE History of Coca-Cola in 25 Minutes'),
    ],
  },
  xiaomi: {
    story: [
      'Lei Jun nasceu em 1969 em Xiantao (Hubei), filho de professores, e se formou em ciência da computação na Universidade de Wuhan em 1991. Entrou na Kingsoft em 1992 como engenheiro, virou CEO em 1998 e levou a empresa à Bolsa de Hong Kong em 2007. Fundou o site de varejo Joyo.com, vendido à Amazon por US$ 75 milhões em 2004.',
      'A Xiaomi foi fundada em 6 de abril de 2010, com seis sócios. Lei estava insatisfeito com os celulares de outras marcas e achou que podia fazer um melhor. O primeiro produto foi o MIUI, versão personalizada do Android, em agosto de 2010; o primeiro celular, o Mi 1, saiu em agosto de 2011.',
      'A empresa cresceu rápido: em 2014 vendeu mais de 60 milhões de celulares e foi avaliada em mais de US$ 45 bilhões. Chegou ao Brasil em 2015, com o Redmi 2 fabricado no país, mas saiu em 2016. Em 2017 passou a Samsung na Índia. Abriu capital em Hong Kong em 2018 e, em 2024, lançou o carro elétrico SU7.',
    ],
    videos: [
      v(
        '2YyhBiNiybQ',
        'Histórias de Negócios de Sucesso',
        'O Steve Jobs da China: A Revolução da Xiaomi',
      ),
      v(
        '7luXttb2bvY',
        'NextGen ID',
        'The Success Story of Xiaomi: Once Derided, Now a Global Smartphone Giant',
      ),
    ],
  },
}
