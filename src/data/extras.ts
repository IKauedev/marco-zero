import type { Video } from './types.ts'

type Extra = { historia: string[]; videos: Video[]; fontes?: string[] }

const v = (id: string, canal: string, titulo: string): Video => ({ id, canal, titulo })

export const EXTRAS: Record<string, Extra> = {
  spacex: {
    historia: [
      'A SpaceX foi criada em março de 2002 por Elon Musk, que havia vendido sua participação no PayPal quando a empresa foi comprada pelo eBay. A meta era reduzir o custo de chegar ao espaço, o que passava por construir os próprios foguetes em vez de comprá-los prontos.',
      'O começo foi difícil: o foguete Falcon 1 falhou nas três primeiras tentativas. Em 28 de setembro de 2008, a quarta chegou à órbita, e meses depois a NASA assinou um contrato de reabastecimento da Estação Espacial Internacional. Em 2012, a cápsula Dragon foi a primeira de uma empresa privada a acoplar à estação.',
      'A Starlink, rede de internet por satélites, teve os primeiros 60 satélites lançados em maio de 2019. No Brasil, a Anatel autorizou a operação em janeiro de 2022. Gwynne Shotwell é presidente e diretora de operações (COO) da empresa.',
    ],
    videos: [
      v('mq2hymWPN1I', 'SpaceX', 'Falcon 1, Flight 4'),
      v('23GzpbNUyI4', '60 Minutes', '2012: SpaceX: Elon Musk’s race to space'),
    ],
    fontes: ['shotwell'],
  },
  tesla: {
    historia: [
      'A Tesla foi fundada em julho de 2003 por Martin Eberhard e Marc Tarpenning, engenheiros do Vale do Silício, para fazer carros elétricos esportivos. Em 2004, Elon Musk liderou a primeira grande rodada de investimento e assumiu a presidência do conselho. JB Straubel passou 15 anos na empresa e chegou a diretor de tecnologia (CTO).',
      'Eberhard foi o CEO original até o fim de 2007. Em 2008, em meio a uma crise de caixa, Musk virou CEO e a empresa entregou o primeiro Roadster. A abertura de capital, na Nasdaq, foi em junho de 2010, e o sedã Model S chegou em 2012.',
      'Hoje a Tesla fabrica carros elétricos, baterias estacionárias e painéis solares, e tem sede em Austin, no Texas, segundo a Wikipédia.',
    ],
    videos: [
      v('pQiT2U5E9tI', 'Visual Capitalist', 'The History of Tesla in 5 Minutes'),
      v('v0uhbuiwxn0', 'Elementar', 'A História da Tesla - Histórias de Sucesso #13'),
    ],
    fontes: ['eberhard', 'tarpenning', 'straubel', 'secTesla'],
  },
  amazon: {
    historia: [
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
    fontes: ['kaphan', 'jassy', 'secAmazon'],
  },
  nvidia: {
    historia: [
      'A Nvidia foi fundada em abril de 1993 por Jensen Huang, Chris Malachowsky e Curtis Priem para fabricar chips gráficos. O primeiro chip, o NV1, vendeu mal, e a empresa passou por dificuldades nos anos 1990.',
      'Abriu capital em janeiro de 1999 e lançou a GeForce 256, vendida como a primeira GPU (unidade de processamento gráfico). Em 2007, o CUDA permitiu usar GPUs para cálculos de uso geral, o que depois abriu caminho para a inteligência artificial.',
      'Em 2023, o valor de mercado passou de US$ 1 trilhão. Huang é CEO desde a fundação; Malachowsky segue como vice-presidente sênior de engenharia e operações, e Priem deixou a empresa em 2003.',
    ],
    videos: [v('luk1osEUiUI', 'UOL', 'Quem é Jensen Huang, presidente e CEO da Nvidia')],
    fontes: ['malachowsky', 'priem', 'secNvidia'],
  },
  apple: {
    historia: [
      'A Apple foi fundada em 1º de abril de 1976 por Steve Jobs, Steve Wozniak e Ronald Wayne, que cuidou da documentação da sociedade. Mike Markkula entrou como investidor-anjo e, quando a empresa foi incorporada, tinha 26% dela. As primeiras máquinas foram montadas na garagem da família de Jobs, em Los Altos. A abertura de capital foi em dezembro de 1980.',
      'Em 1985, Jobs deixou a empresa após uma disputa com a diretoria; o CEO era John Sculley, que ele próprio havia recrutado em 1983. Em 1997, a Apple comprou a NeXT, Jobs voltou, e a Microsoft investiu US$ 150 milhões na empresa. O iPhone foi apresentado em 2007.',
      'Jobs morreu em outubro de 2011. Tim Cook, que entrou em 1998 como vice-presidente sênior de operações, foi CEO de agosto de 2011 a 31 de agosto de 2026 e hoje é presidente do conselho. John Ternus é o CEO atual.',
    ],
    videos: [
      v('jru7YWoeBmk', 'Elementar', 'A História da Apple - Histórias de Sucesso #18'),
      v('s4pVFLUlx8g', 'Apple Explained', 'History of Steve Jobs (Full Documentary)'),
    ],
    fontes: ['wozniak', 'wayne', 'markkula', 'secApple'],
  },
  google: {
    historia: [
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
    fontes: ['brin', 'schmidt', 'pichai', 'wojcicki', 'secAlphabet'],
  },
  meta: {
    historia: [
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
    fontes: ['saverin', 'moskovitz', 'hughes', 'sandberg', 'secMeta'],
  },
  microsoft: {
    historia: [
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
    fontes: ['allen', 'ballmer', 'nadella', 'secMicrosoft'],
  },
  netflix: {
    historia: [
      'Reed Hastings e Marc Randolph fundaram a Netflix em agosto de 1997, em Scotts Valley, na Califórnia, para alugar DVDs pelo correio. Randolph foi o primeiro CEO; Hastings, que já havia criado e vendido a Pure Software, assumiu depois.',
      'A empresa abriu capital em maio de 2002 e lançou o streaming em 2007. Em 2011, chegou ao Brasil, e o plano de separar o serviço de DVDs (Qwikster) irritou assinantes e foi cancelado. Em 2013, estreou House of Cards, a primeira grande série original.',
      'Ted Sarandos, que cuidava de conteúdo, virou co-CEO em 2020. Hastings deixou o cargo de CEO em 2023.',
    ],
    videos: [
      v('uRfwKgm_hTM', 'TecMundo', 'A história da Netflix - TecMundo'),
      v('pMZPTnWpaWk', 'Netflix', 'The Story of Netflix | 25th Anniversary'),
    ],
    fontes: ['randolph', 'sarandos', 'secNetflix'],
  },
  spotify: {
    historia: [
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
    fontes: ['lorentzon'],
  },
  airbnb: {
    historia: [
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
    fontes: ['gebbia', 'blecharczyk', 'secAirbnb'],
  },
  uber: {
    historia: [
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
    fontes: ['camp', 'khosrowshahi', 'secUber'],
  },
  openai: {
    historia: [
      'A OpenAI foi criada em dezembro de 2015, em São Francisco, como laboratório de pesquisa sem fins lucrativos, por Sam Altman, Elon Musk, Greg Brockman, Ilya Sutskever e outros. Brockman deixou a Stripe, onde foi CTO, para cofundar a empresa, e também atuou como CTO da OpenAI. Sutskever é cientista de aprendizado de máquina e contribuiu para os modelos GPT.',
      'Em 2019, a empresa criou um braço com lucro limitado e recebeu US$ 1 bilhão da Microsoft. Em 30 de novembro de 2022, lançou o ChatGPT. Mira Murati foi diretora de tecnologia (CTO) de maio de 2022 a setembro de 2024.',
      'Em novembro de 2023, o conselho afastou Altman; Murati foi CEO interina por três dias, e Altman voltou ao cargo cinco dias depois. Hoje a OpenAI é uma empresa de benefício público (PBC), e Brockman é presidente.',
    ],
    videos: [
      v('oYhoNk269uw', 'Wayne Hu', 'Becoming Sam Altman: The OpenAI Story'),
      v('bj97voweOQM', 'Passo a Passo Empreendedor', 'QUEM É SAM ALTMAN? - O CEO DA OPEN AI'),
    ],
    fontes: ['brockman', 'sutskever', 'murati'],
  },
  nubank: {
    historia: [
      'O Nubank foi fundado em 2013, em São Paulo, por David Vélez, Cristina Junqueira e Edward Wible. Vélez, colombiano, vinha do mercado financeiro e de capital de risco. Cristina, engenheira, nasceu em Ribeirão Preto (SP).',
      'Em 2014, a empresa lançou o cartão de crédito roxo, controlado por aplicativo. Em 2018, recebeu um aporte que a avaliou em mais de US$ 1 bilhão, e virou unicórnio. Em dezembro de 2021, abriu capital na Bolsa de Nova York.',
      'Cristina Junqueira lidera hoje a operação nos Estados Unidos, e Vélez é CEO.',
    ],
    videos: [
      v('zNfT4bW2eH0', 'InvestNews BR', 'A ideia por trás do Nubank'),
      v('1lECGIl70DI', 'InvestNews BR', 'Como o Nubank saiu do papel'),
    ],
    fontes: ['junqueira'],
  },
  'mercado-livre': {
    historia: [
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
    fontes: ['mlpt', 'secMl'],
  },
  magalu: {
    historia: [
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
    fontes: ['magalupt', 'frederico'],
  },
  ambev: {
    historia: [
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
    fontes: ['ambevpt', 'telles', 'sicupira'],
  },
  embraer: {
    historia: [
      'A Embraer foi criada em agosto de 1969 pelo governo brasileiro, em São José dos Campos (SP), a partir de um projeto do Centro Técnico Aeroespacial. Ozires Silva, engenheiro formado no ITA que liderou o projeto do avião Bandeirante, foi o primeiro presidente.',
      'Nos anos 1990, a empresa passou por uma crise financeira e foi privatizada em dezembro de 1994. Em 2000, listou recibos de ações na Bolsa de Nova York.',
      'Hoje é a terceira maior fabricante de aviões comerciais do mundo, atrás de Airbus e Boeing, e líder no segmento de até 130 assentos, segundo a Wikipédia. O acordo com a Boeing, de 2018, foi encerrado em abril de 2020, e as empresas divergiram sobre os motivos.',
    ],
    videos: [
      v('Z2Mk4T02yxA', 'Embraer', 'O Voo do Impossível'),
      v('Cw5-0Mx4tx8', 'TecMundo', 'A história da Embraer – História da Tecnologia'),
    ],
    fontes: ['embraerpt'],
  },
  natura: {
    historia: [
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
    fontes: ['naturapt', 'leal', 'passos'],
  },
  ifood: {
    historia: [
      'A história do iFood começou fora do mundo digital: em 1997, com a Disk Cook, um guia impresso de cardápios com uma central telefônica para receber pedidos. Em 15 de maio de 2011, Patrick Sigrist, Eduardo Baer, Guilherme Bonifácio e Felipe Fioravante fundaram o iFood.',
      'Entre 2011 e 2014, a empresa recebeu quatro rodadas de investimento. Em 2014, a Movile virou dona majoritária. Em novembro de 2018, anunciou um aporte de US$ 500 milhões e virou unicórnio.',
      'Hoje pertence à holandesa Prosus e à Movile e tem mais de 80% do mercado de delivery de comida no Brasil.',
    ],
    videos: [
      v('AFe4kzFrKng', 'Curioso Mercado', 'Como o IFood se tornou uma empresa de US$ 5,4 bilhões'),
      v('V8DrO9LumfA', 'Passo a Passo Empreendedor', 'A HISTÓRIA DO IFOOD'),
    ],
    fontes: ['ifoodpt'],
  },
  picpay: {
    historia: [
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
    fontes: ['picpaypt'],
  },
  stone: {
    historia: [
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
    fontes: ['stonept'],
  },
  quintoandar: {
    historia: [
      'O QuintoAndar foi fundado no início de 2013, em São Paulo, por Gabriel Braga e André Penha, que é cofundador e diretor de tecnologia (CTO).',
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
    fontes: ['quintoandarpt', 'ytPenha'],
  },
  '99': {
    historia: [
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
    fontes: ['n99pt'],
  },
  vale: {
    historia: [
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
    fontes: ['valept', 'eliezer', 'agnelli'],
  },
}
