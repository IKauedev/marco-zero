import type { Leader } from './types.ts'

// Each entry comes only from the cited sources. When a source does not cover a stage, the field is omitted.
export const LEADERS: Record<string, Leader[]> = {
  spacex: [
    {
      name: 'Elon Musk',
      role: 'Fundador e CEO',
      person: 'elon-musk',
      life: 'Nasceu em Pretória, na África do Sul, em 1971, filho de uma modelo e nutricionista e de um engenheiro eletromecânico. Mudou-se para o Canadá em 1989 e se formou em 1997 na Universidade da Pensilvânia, antes de ir para a Califórnia atrás de negócios próprios.',
      idea: 'Fundou a SpaceX em 2002, com o dinheiro da venda da participação no PayPal, para baixar o custo de chegar ao espaço, o que exigia construir os próprios foguetes.',
      building:
        'Em 28 de setembro de 2008, a quarta tentativa do Falcon 1 chegou à órbita; meses depois a NASA assinou o contrato de reabastecimento da Estação Espacial Internacional.',
      sacrifices:
        'Os três primeiros lançamentos do Falcon 1 falharam. Em 2008, com SpaceX e Tesla em dificuldade de caixa, usou recursos próprios para manter as duas empresas.',
      sources: ['musk', 'spacex'],
    },
  ],
  tesla: [
    {
      name: 'Elon Musk',
      role: 'Presidente do conselho e, desde 2008, CEO',
      person: 'elon-musk',
      life: 'Veja a história de vida de Musk na página da SpaceX.',
      idea: 'Entrou na Tesla em 2004 como investidor-anjo, liderando a primeira grande rodada, e assumiu a presidência do conselho.',
      building:
        'Tornou-se CEO e arquiteto de produto em 2008; naquele ano a empresa entregou o primeiro Roadster. A abertura de capital foi em junho de 2010, e o Model S chegou em 2012.',
      sacrifices:
        'Em 2008, com SpaceX e Tesla em dificuldade de caixa, usou recursos próprios para manter as duas empresas.',
      sources: ['musk', 'tesla'],
    },
    {
      name: 'Martin Eberhard',
      role: 'Cofundador e primeiro CEO',
      person: 'martin-eberhard',
      life: 'Nasceu na Califórnia e cresceu em Kensington, nas colinas de Berkeley. Estudou engenharia da computação (1982) e engenharia elétrica (1984) na Universidade de Illinois e começou como engenheiro na Wyse Technology.',
      idea: 'Em 1996 fundou a NuvoMedia com Marc Tarpenning, que criou um dos primeiros leitores de e-books; a experiência de comprar baterias de íons de lítio para o aparelho ajudou a inspirar a ideia do carro elétrico. Ele tentou comprar o protótipo de um esportivo elétrico, o tzero, e deu apoio financeiro e técnico à conversão para baterias de lítio.',
      building: 'Fundou a Tesla em julho de 2003 com Tarpenning e foi o CEO até o fim de 2007.',
      sacrifices:
        'Em 2009 processou Elon Musk por difamação e quebra de contrato, alegando que Musk o havia afastado da empresa; desistiu da ação em agosto de 2009, por motivos não divulgados.',
      sources: ['eberhard'],
    },
    {
      name: 'JB Straubel',
      role: 'Diretor de tecnologia (CTO)',
      person: 'jb-straubel',
      life: 'Nasceu em 1975 em Des Moines, Iowa. É bacharel em engenharia de sistemas de energia e mestre em engenharia de energia pela Universidade Stanford.',
      idea: 'Antes da Tesla foi CTO e cofundador da Volacom.',
      building:
        'Entrou em 2004 como quinto funcionário e é considerado cofundador por acordo judicial. Liderou o projeto das células de bateria, a cadeia de suprimentos e a primeira Gigafactory, até a produção do Model 3.',
      sacrifices:
        'Passou 15 anos na empresa. Em 2017 fundou a Redwood Materials, de reciclagem de baterias, deixou o cargo de CTO em julho de 2019 e voltou como conselheiro independente em 2023.',
      sources: ['straubel'],
    },
  ],
  amazon: [
    {
      name: 'Jeff Bezos',
      role: 'Fundador e CEO até 2021',
      person: 'jeff-bezos',
      life: 'Nasceu em Albuquerque em 1964; a mãe tinha 17 anos e o pai, 19. Os pais se separaram quando ele tinha 17 meses, e a mãe se casou com Miguel Bezos, imigrante cubano, que o adotou; a família foi para Houston e Miami. Formou-se em engenharia em Princeton, em 1986.',
      idea: 'Escreveu o plano de negócios durante uma viagem de carro de Nova York a Seattle e fundou a Amazon em 5 de julho de 1994, numa garagem alugada em Bellevue.',
      building:
        'Aceitou cerca de US$ 300 mil dos pais como investimento. Com o dinheiro da oferta de ações de 1997, comprou empresas menores durante a expansão das pontocom.',
      sacrifices:
        'Avisou os primeiros investidores de que havia 70% de chance de a Amazon falir. No fim de 2000, o caixa chegou a US$ 350 milhões, ele pediu US$ 2 bilhões emprestados a bancos, fechou centros de distribuição e demitiu 14% dos funcionários. Pets.com e Kozmo.com, nos quais investiu, fracassaram.',
      sources: ['bezos'],
    },
    {
      name: 'Werner Vogels',
      role: 'Diretor de tecnologia (CTO)',
      life: 'Nasceu em 1958. Estudou ciência da computação na Hague University of Applied Sciences (1989) e fez doutorado na Vrije Universiteit Amsterdam. Foi pesquisador de ciência da computação na Universidade Cornell de 1994 a 2004.',
      idea: 'É CTO e vice-presidente da Amazon, responsável por impulsionar a inovação tecnológica da empresa; a fonte não detalha como entrou nem o que enfrentou.',
      sources: ['vogels'],
    },
  ],
  nvidia: [
    {
      name: 'Jensen Huang',
      role: 'Cofundador e CEO',
      person: 'jensen-huang',
      life: 'Nasceu em Taipei em 1963 e passou a infância em Tainan e na Tailândia, onde o pai trabalhava numa refinaria. Aos nove anos os pais o mandaram morar nos EUA, sem que ele falasse inglês com fluência; foi viver com um tio em Tacoma, no estado de Washington, com o irmão mais velho. Fez mestrado em Stanford.',
      idea: 'Concebeu a Nvidia com Chris Malachowsky e Curtis Priem, em 1993, num restaurante Denny’s em San Jose, Califórnia.',
      building:
        'Levou a empresa dos chips gráficos (GPUs) à computação de alto desempenho e à inteligência artificial.',
      sacrifices:
        'Nos anos 1990, conduziu a empresa para fora de uma situação de quase falência. O primeiro chip, o NV1, vendeu mal.',
      sources: ['huang', 'nvidia', 'nv1'],
    },
    {
      name: 'Chris Malachowsky',
      role: 'Cofundador, vice-presidente sênior de engenharia e operações',
      person: 'chris-malachowsky',
      life: 'Cresceu em Ocean Township, Nova Jersey. É formado em engenharia elétrica pela Universidade da Flórida (1983) e mestre pela Santa Clara University (1986).',
      building:
        'Trabalha na Nvidia desde a fundação, em 1993, e é vice-presidente sênior de engenharia e operações.',
      sources: ['malachowsky'],
    },
    {
      name: 'Curtis Priem',
      role: 'Cofundador',
      person: 'curtis-priem',
      life: 'Projetou o primeiro processador gráfico profissional para PC, o IBM Professional Graphics Adapter, quando trabalhava na Vermont Microsystems, em Winooski, Vermont.',
      building: 'Cofundou a Nvidia em 1993.',
      sacrifices: 'Deixou a empresa em 2003 e vendeu todas as suas ações até 2006.',
      sources: ['priem'],
    },
  ],
  apple: [
    {
      name: 'Steve Jobs',
      role: 'Cofundador e CEO',
      person: 'steve-jobs',
      life: 'Foi adotado por Paul e Clara Jobs, que usaram todas as economias para comprar uma casa nova em 1967 e prometeram pagar a faculdade do filho. O pai construiu uma bancada de trabalho na garagem para passar o gosto pela mecânica. Largou a faculdade de Reed depois de um semestre, sem avisar os pais, dormiu no chão de dormitórios de amigos e devolveu garrafas de Coca-Cola para ter dinheiro para comer.',
      idea: 'Tinha interesse por eletrônica desde o ensino médio e se inspirou num artigo da Esquire de 1971, “Secrets of the Little Blue Box”. Fundou a Apple em 1976 com Steve Wozniak.',
      sacrifices:
        'Em 1985 deixou a Apple depois de uma longa disputa de poder com o conselho e o CEO John Sculley. Voltou em 1997 como CEO, quando a empresa estava perto da falência, e ficou até 2011.',
      sources: ['jobs', 'wozniak'],
    },
    {
      name: 'Steve Wozniak',
      role: 'Cofundador e engenheiro',
      person: 'steve-wozniak',
      life: 'Estudou no De Anza College e, a partir de 1971, na Universidade da Califórnia em Berkeley. Era conhecido como “Berkeley Blue” na cena dos phreakers por causa de uma blue box que projetou.',
      idea: 'Em 1975 começou a desenvolver o computador que virou o Apple I, vendido em 1976 com Jobs.',
      building:
        'Foi o principal projetista do Apple II, lançado em 1977, um dos primeiros microcomputadores de grande sucesso.',
      sacrifices:
        'Afastou-se da empresa por pouco tempo depois de um acidente de avião e saiu em definitivo em 1985; passou a ser funcionário em caráter cerimonial.',
      sources: ['wozniak'],
    },
  ],
  google: [
    {
      name: 'Larry Page',
      role: 'Cofundador e CEO',
      person: 'larry-page',
      life: 'Nasceu em 1973; o pai era doutor em ciência da computação, e a mãe dava aulas de programação. Fez música no Interlochen Arts Camp, e diz que a formação musical alimentou a obsessão por velocidade na computação.',
      idea: 'No doutorado em Stanford, seu orientador, Terry Winograd, o incentivou a seguir a ideia que virou o buscador; Sergey Brin se interessou pela complexidade do projeto.',
      building:
        'A dupla usou o quarto de Page como laboratório, com peças de computadores baratos, e depois alugou por US$ 1.700 por mês a garagem de Susan Wojcicki, em Menlo Park. Levantou dinheiro com professores, familiares e amigos, incluindo um empréstimo de US$ 1 milhão.',
      sacrifices:
        'Foi CEO de 1997 a agosto de 2001, quando Eric Schmidt assumiu, e de novo de abril de 2011 a julho de 2015, quando virou CEO da Alphabet.',
      sources: ['page', 'brin'],
    },
    {
      name: 'Sergey Brin',
      role: 'Cofundador e presidente da Alphabet até 2019',
      person: 'sergey-brin',
      life: 'Nasceu em Moscou, em 1973, numa família russo-judaica. Em 1977, o pai anunciou que, por causa do antissemitismo na União Soviética, era hora de emigrar. Ao pedir o visto, em 1978, o pai foi demitido; por oito meses os pais viveram sem renda fixa, em trabalhos temporários, com medo de ter o pedido negado.',
      building:
        'Abandonou o doutorado em Stanford para começar o Google na garagem de Susan Wojcicki.',
      sources: ['brin'],
    },
  ],
  meta: [
    {
      name: 'Mark Zuckerberg',
      role: 'Cofundador e CEO',
      person: 'mark-zuckerberg',
      life: 'Cresceu em Dobbs Ferry, Nova York, numa família judaica, filho de um dentista e de uma psiquiatra. Estudou no Phillips Exeter Academy e foi capitão da equipe de esgrima.',
      idea: 'Criou o Facemash, em que estudantes votavam nas fotos mais bonitas, e depois o thefacebook, em fevereiro de 2004.',
      building:
        'Largou Harvard no segundo ano para terminar o projeto e, naquele verão, conheceu Peter Thiel, que investiu na empresa.',
      sacrifices:
        'Três alunos de Harvard o acusaram de enganá-los e de usar as ideias deles; o caso terminou em acordo de 1,2 milhão de ações do Facebook e US$ 20 milhões em dinheiro, em 2008.',
      sources: ['zuckerberg', 'meta'],
    },
    {
      name: 'Dustin Moskovitz',
      role: 'Cofundador',
      person: 'dustin-moskovitz',
      life: 'Estudou no Vanguard High School e cursou economia por dois anos em Harvard.',
      building:
        'Em junho de 2004 tirou um ano de folga de Harvard, com Zuckerberg e Chris Hughes, e mudou a base do Facebook para Palo Alto, onde contrataram oito funcionários.',
      sacrifices: 'Deixou o Facebook em 2008 para cofundar a Asana com Justin Rosenstein.',
      sources: ['moskovitz'],
    },
  ],
  microsoft: [
    {
      name: 'Bill Gates',
      role: 'Cofundador e CEO até 2000',
      person: 'bill-gates',
      life: 'Filho de um advogado de destaque e de uma conselheira de empresas, entrou em Harvard em 1973 e fez cursos como Math 55 e de ciência da computação avançada.',
      idea: 'Com Paul Allen, amigo de infância, formou na escola Lakeside um clube de programação que achava erros em software em troca de mais tempo de computador. Suas memórias do projeto do BASIC para o Altair estão no livro Programmers at Work.',
      building: 'Largou Harvard em 1975 para cofundar e liderar a Microsoft.',
      sacrifices:
        'Em 1983, depois do diagnóstico de linfoma de Allen, houve uma disputa por participação acionária entre os dois; Gates tentou comprar a parte de Allen por US$ 5 por ação e Allen recusou.',
      sources: ['gates', 'allen'],
    },
    {
      name: 'Paul Allen',
      role: 'Cofundador',
      person: 'paul-allen',
      life: 'Estudou na Lakeside School, em Seattle, de 1965 a 1971, onde conheceu Bill Gates. Os dois foram proibidos de usar o laboratório da Universidade de Washington em 1971 por abuso do privilégio. Em 1972, depois da morte de Kent Evans num acidente de montanhismo, Gates recorreu a Allen para concluir um sistema de horários da escola.',
      idea: 'Formou com Gates, Ric Weiland e Kent Evans o Lakeside Programming Club, que achava erros em software em troca de tempo de computador. Largou a faculdade depois de dois anos para trabalhar como programador na Honeywell, em Boston, perto de Harvard, onde Gates estudava.',
      sacrifices:
        'Saiu do dia a dia da Microsoft no início de 1983, depois de um diagnóstico de linfoma de Hodgkin. Recusou a oferta de Gates de comprar sua participação e ficou com as ações, o que o tornou bilionário na abertura de capital. Deixou o conselho em 2000.',
      sources: ['allen'],
    },
  ],
  netflix: [
    {
      name: 'Reed Hastings',
      role: 'Cofundador e CEO até 2023',
      person: 'reed-hastings',
      life: 'Nasceu em 1960, filho de um advogado do governo americano e de uma mãe de família tradicional de Boston que ensinou os filhos a desdenhar da alta sociedade. Vendeu aspiradores de pó de porta em porta num ano sabático antes da faculdade e se formou em matemática no Bowdoin College, em 1983.',
      idea: 'A ideia da Netflix surgiu depois que saiu da Pure Software. Ele e Marc Randolph dividiam o carro entre Santa Cruz e o Vale do Silício durante cerca de quatro meses, enquanto a fusão com a Rational era concluída, e nesses trajetos nasceu a ideia.',
      building:
        'Não achando um DVD para testar o conceito, os dois enviaram um CD pelo correio até a casa de Hastings; como chegou intacto, decidiram entrar no negócio. Hastings, a mãe de Randolph e Steve Kahn foram os primeiros investidores, em 1996 e 1997.',
      sacrifices:
        'Hastings rejeitou, como linha de negócio, o quiosque de aluguel de filmes Netflix Express, que Mitch Lowe depois transformou na Redbox.',
      sources: ['hastings', 'randolph'],
    },
    {
      name: 'Marc Randolph',
      role: 'Cofundador e primeiro CEO',
      person: 'marc-randolph',
      life: 'Nasceu em 1958; um tio-avô era Sigmund Freud e outro, Edward Bernays, pioneiro das relações públicas. Foi instrutor da National Outdoor Leadership School e se formou em geologia na Hamilton College. O primeiro emprego, em 1981, foi na editora musical Cherry Lane, onde aprendeu sozinho marketing direto cuidando da venda de partituras pelo correio.',
      idea: 'A ideia nasceu nas caronas com Hastings; o teste foi o CD enviado pelo correio.',
      building:
        'Projetou a interface do site como um catálogo de filmes e uma plataforma de pesquisa de mercado, para testar versões o tempo todo e aperfeiçoar a experiência.',
      sources: ['randolph'],
    },
  ],
  spotify: [
    {
      name: 'Daniel Ek',
      role: 'Fundador, ex-CEO e presidente executivo',
      person: 'daniel-ek',
      life: 'Nasceu em 1983, na Suécia. Fazia sites e usava tecnologias de código aberto aos 14 anos. Estudou engenharia no KTH, mas largou o curso depois de oito semanas para se dedicar à carreira em TI. Passou por Tradera, Stardoll (como CTO) e fundou a Advertigo, vendida em 2006 à TradeDoubler.',
      idea: 'Teve a ideia do Spotify por volta de 2002, quando o Napster, serviço de músicas peer-to-peer, foi fechado e outro site ilegal, o Kazaa, tomou o lugar.',
      building:
        'A empresa começou autofinanciada, com € 30 milhões de Ek, e só depois recebeu investidores de fora.',
      sources: ['ek'],
    },
    {
      name: 'Martin Lorentzon',
      role: 'Cofundador',
      person: 'martin-lorentzon',
      life: 'Cresceu em Borås, filho de uma professora e de um economista, e estudou na Chalmers, em Gotemburgo. Na escola primária disse aos colegas que queria vender uma caixa de fósforos para cada chinês e ficar bilionário.',
      idea: 'No Vale do Silício trabalhou numa gestora de investimentos e, em 2005, vendeu sua opção da Tradedoubler por US$ 70 milhões.',
      building:
        'Ao tentar atrair investidores para o Spotify, não ficou satisfeito com os termos que lhe ofereceram.',
      sources: ['lorentzon'],
    },
  ],
  airbnb: [
    {
      name: 'Brian Chesky',
      role: 'Cofundador e CEO',
      person: 'brian-chesky',
      life: 'Nasceu em 1981; os pais eram assistentes sociais, o pai de origem polonesa e a mãe, italiana. Gosta de desenhar e é designer industrial.',
      idea: 'Conheceu Michael Seibel, que o aproximou da Y Combinator.',
      building:
        'Ao fim do curso, Greg McAdoo, da Sequoia Capital, investiu US$ 585 mil. A empresa operava do apartamento de Chesky e Gebbia, e Chesky chegou a se mudar para imóveis alugados pela própria plataforma.',
      sacrifices:
        'Chesky e Joe Gebbia tinham, cada um, US$ 20 mil em dívidas depois da convenção do Partido Democrata; a venda de cereais com marca própria rendeu de US$ 20 mil a US$ 30 mil e permitiu pagar a maior parte.',
      sources: ['chesky'],
    },
    {
      name: 'Nathan Blecharczyk',
      role: 'Cofundador e primeiro CTO',
      person: 'nathan-blecharczyk',
      life: 'Cresceu em Boston e estudou na Boston Latin Academy, formando-se em 2001. No ensino médio ganhou dinheiro com uma empresa de software de hospedagem de sites e, em Harvard, escreveu programas até ganhar o bastante para pagar a mensalidade.',
      building:
        'Abandonou a empresa de hospedagem em 2002 para focar nos estudos. Foi o primeiro CTO do Airbnb e hoje é diretor de estratégia e presidente do Airbnb China.',
      sacrifices:
        'A empresa de hospedagem dele chegou a constar numa lista do projeto Spamhaus de serviços usados por spammers.',
      sources: ['blecharczyk'],
    },
  ],
  uber: [
    {
      name: 'Travis Kalanick',
      role: 'Cofundador e CEO até 2017',
      person: 'travis-kalanick',
      life: 'Nasceu em 1976 em Los Angeles; o pai era engenheiro civil da prefeitura e a mãe trabalhava com publicidade no varejo. Largou a UCLA em 1998 para trabalhar na Scour, de busca multimídia e compartilhamento de arquivos.',
      idea: 'Antes da Uber, cofundou a Red Swoosh, rede de distribuição de conteúdo vendida à Akamai em 2007.',
      sacrifices:
        'A Scour precisou aceitar termos desfavoráveis de investidores e pediu falência (Chapter 11) em setembro de 2000, o que azedou a visão dele sobre a relação entre fundadores e investidores. Deixou a Uber em 2017, sob pressão por acusações de que ignorou denúncias de assédio sexual na empresa, e vendeu cerca de 90% de suas ações por US$ 2,5 bilhões.',
      sources: ['kalanick'],
    },
    {
      name: 'Garrett Camp',
      role: 'Cofundador',
      person: 'garrett-camp',
      life: 'Nasceu em 1978; o pai era economista e a mãe, artista, e ambos viraram construtores de casas. Formou-se em engenharia elétrica na Universidade de Calgary, em 2001, e fez mestrado em engenharia de software.',
      idea: 'Em 2002 cofundou o StumbleUpon, o primeiro buscador personalizado, antes de cofundar a Uber.',
      sources: ['camp'],
    },
  ],
  openai: [
    {
      name: 'Sam Altman',
      role: 'CEO',
      person: 'sam-altman',
      life: 'Nasceu em 1985, filho de uma dermatologista e de um corretor de imóveis. Aos oito anos ganhou o primeiro computador, um Macintosh, e passou a aprender a programar e a desmontar o equipamento. Largou Stanford depois de dois anos de ciência da computação.',
      idea: 'Cofundou o Loopt, aplicativo de rede social por localização para celulares, e foi seu CEO.',
      building:
        'No Loopt levantou mais de US$ 30 milhões em capital de risco. É CEO da OpenAI desde 2019.',
      sacrifices:
        'Em março de 2012, sem conseguir tração de usuários, o Loopt foi vendido à Green Dot por US$ 43,4 milhões. Em 2023, o conselho o destituiu por não ser “consistentemente sincero”; depois da reação de funcionários e investidores, foi reintegrado cinco dias depois.',
      sources: ['altman'],
    },
    {
      name: 'Greg Brockman',
      role: 'Cofundador, presidente e ex-CTO da Stripe',
      person: 'greg-brockman',
      life: 'Nasceu em 1987 e ganhou medalha de prata na Olimpíada Internacional de Química de 2006. Entrou em Harvard em 2008, saiu um ano depois e passou rapidamente pelo MIT.',
      building:
        'Largou o MIT em 2010 para entrar na Stripe, fundada pelo colega Patrick Collison e por John Collison, e foi o primeiro CTO da empresa, em 2013. Cofundou a OpenAI e é seu presidente.',
      sacrifices:
        'Em 17 de novembro de 2023, ao saber que fora removido do conselho depois da demissão de Altman, anunciou a própria saída.',
      sources: ['brockman'],
    },
  ],
  alibaba: [
    {
      name: 'Jack Ma',
      role: 'Fundador',
      person: 'jack-ma',
      life: 'Nasceu em 1964 em Hangzhou. Interessou-se por inglês quando criança e, aos 12 anos, comprou um rádio de bolso para ouvir emissoras em inglês. Durante nove anos pedalou 27 km por dia para trabalhar como guia de turistas estrangeiros e praticar o idioma; um deles o apelidou de “Jack”.',
      idea: 'Fundou a Alibaba com 17 amigos e alunos.',
      sacrifices:
        'Foi mal na escola: tirou 31 pontos em matemática no exame de entrada do ensino médio e 1 ponto na primeira tentativa do vestibular, em 1982; reprovou de novo em 1983 e seguiu com a ideia de estudar contra a oposição da família. Depois de se formar, em 1988, foi recusado em 31 empregos de entrada. Diz que se candidatou dez vezes à Harvard Business School e foi rejeitado todas as vezes.',
      sources: ['jackma', 'alibaba'],
    },
  ],
  nike: [
    {
      name: 'Phil Knight',
      role: 'Cofundador, ex-CEO e presidente',
      person: 'phil-knight',
      life: 'Nasceu em 1938 e cresceu no bairro de Eastmoreland, em Portland. Quando o pai se recusou a lhe dar emprego de verão no jornal da família, foi trabalhar no concorrente e corria 7 milhas para casa toda manhã. Correu meio-fundo na Universidade do Oregon, com melhor marca de 4min13s na milha, e se formou em administração em três anos, em 1959.',
      idea: 'Começou importando tênis japoneses. O treinador Bill Bowerman, para surpresa dele, encomendou os tênis Tiger e ofereceu-se para ser sócio, trazendo ideias de design de produto.',
      building:
        'A trajetória da marca, de importar tênis japoneses a uma investigação federal, está no livro de memórias Shoe Dog, de 2016.',
      sacrifices:
        'Deixou o cargo de CEO em 18 de novembro de 2004, mas continuou como presidente do conselho.',
      sources: ['pknight', 'nike'],
    },
    {
      name: 'Bill Bowerman',
      role: 'Cofundador e treinador de atletismo',
      person: 'bill-bowerman',
      life: 'Nasceu em 1911; o pai foi governador do Oregon. Os pais se divorciaram em 1913, e um irmão gêmeo morreu num acidente de elevador quando tinha dois anos. Treinou 31 atletas olímpicos, entre eles 16 corredores que fizeram a milha em menos de quatro minutos.',
      idea: 'Suas ideias de design levaram, em 1966, a um tênis de corrida que em 1968 foi batizado de Nike Cortez e virou um dos mais vendidos. Ficou conhecido por, em 1970 ou 1971, estragar a máquina de waffle da esposa ao testar borracha prensada para uma sola leve e aderente.',
      sources: ['bowerman'],
    },
  ],
  walmart: [
    {
      name: 'Sam Walton',
      role: 'Fundador e CEO até 1988',
      person: 'sam-walton',
      life: 'Nasceu em 1918. O pai se mudou com a família de pequena cidade em pequena cidade, sobretudo no Missouri, trabalhando com hipotecas rurais durante a Grande Depressão; a fazenda não rendia o bastante para sustentar a família.',
      idea: 'Em 1945, com um empréstimo de US$ 20 mil do sogro, Leland Robson, e US$ 5 mil que guardou no Exército, comprou uma loja de variedades Ben Franklin em Newport, Arkansas.',
      building:
        'Incentivava os gerentes a investir na própria loja, com participação acionária, muitas vezes de até US$ 1.000.',
      sacrifices:
        'O dono do imóvel recusou renovar o contrato de aluguel, porque queria a loja para o filho; a falta de opção de renovação e o aluguel de 5% das vendas foram lições. Em Bentonville, o dono de um ponto recusou seis vezes, e Walton quase desistiu, até o sogro pagar US$ 20 mil, sem ele saber, para garantir o aluguel.',
      sources: ['swalton', 'walmart'],
    },
  ],
  salesforce: [
    {
      name: 'Marc Benioff',
      role: 'Cofundador, presidente e CEO',
      person: 'marc-benioff',
      life: 'Nasceu em 1964, neto de um advogado e membro da Câmara de Supervisores de São Francisco que defendeu a criação do metrô BART. Cresceu em Hillsborough e se formou em administração na Universidade do Sul da Califórnia, em 1986. Ainda no ensino médio, vendeu seu primeiro aplicativo, How to Juggle, por US$ 75.',
      idea: 'No início dos anos 2000 ampliou a oferta da Salesforce com a ideia de uma plataforma na qual desenvolvedores criam aplicativos.',
      building: 'Contou a história da empresa no livro Behind the Cloud (2009), com Carlye Adler.',
      sources: ['benioff', 'salesforce'],
    },
  ],
  stripe: [
    {
      name: 'Patrick Collison',
      role: 'Cofundador e CEO',
      person: 'patrick-collison',
      life: 'Nasceu em 1988 e cresceu em Dromineer, no condado de Tipperary, Irlanda. Fez o primeiro curso de computação aos oito anos e começou a programar aos dez. Aos 16, venceu a Young Scientist and Technology Exhibition com um projeto de inteligência artificial.',
      idea: 'Em 2008, aos 19 anos, ele e o irmão John venderam a Auctomatic à Live Current Media e viraram milionários. Largou o MIT em 2009, depois de abrir negócios.',
      building:
        'Fundou a Stripe em 2010; em 2011 a empresa recebeu US$ 2 milhões, inclusive de Elon Musk, Peter Thiel e das gestoras Sequoia, Andreessen Horowitz e SV Angel. Em 2016, uma rodada avaliou a empresa em US$ 9,2 bilhões e fez dos irmãos os mais jovens bilionários que fizeram a própria fortuna.',
      sources: ['pcollison'],
    },
    {
      name: 'John Collison',
      role: 'Cofundador e presidente',
      person: 'john-collison',
      life: 'Cresceu em Dromineer. Em 2007 fundou com o irmão Patrick, em Limerick, a Shuppa, que se fundiu à Auctomatic, empresa de ferramentas para o eBay financiada pela Y Combinator. Mudou-se para o Vale do Silício.',
      building:
        'A Auctomatic foi vendida por US$ 5 milhões em março de 2008, quando tinha 17 anos. Entrou em Harvard em 2009 e largou em 2010 para cofundar a Stripe.',
      sources: ['jcollison'],
    },
  ],
  inditex: [
    {
      name: 'Amancio Ortega',
      role: 'Fundador',
      person: 'amancio-ortega',
      life: 'Largou a escola e se mudou para A Coruña aos 14 anos, por causa do emprego do pai numa ferrovia. Logo arrumou trabalho como ajudante na camisaria Gala, onde aprendeu a fazer roupas à mão.',
      idea: 'Em 1963 fundou a Confecciones Goa para vender roupões acolchoados. Em 1975 abriu a primeira Zara com a mulher, Rosalía Mera.',
      building:
        'Em 2009 a Inditex tinha mais de 6.000 lojas, 92 mil funcionários e Ortega detinha 59,29%. Preferia se vestir de forma simples, sem gravata, e nenhuma das peças que usava era da Zara.',
      sacrifices:
        'Em 2011 anunciou a aposentadoria e indicou o CEO Pablo Isla para o seu lugar na liderança da empresa.',
      sources: ['ortega'],
    },
  ],
  moderna: [
    {
      name: 'Stéphane Bancel',
      role: 'CEO desde 2011',
      person: 'stephane-bancel',
      life: 'Nasceu em 1972, filho de um engenheiro e de uma médica, que se divorciaram quando ele tinha oito anos. Gostava de computadores, matemática e ciências. Fez engenharia na CentraleSupélec e engenharia biológica na Universidade de Minnesota, com mestrado nas duas, e MBA em Harvard.',
      idea: 'Antes de entrar na Moderna, foi CEO da francesa de diagnósticos bioMérieux.',
      building:
        'Assumiu como CEO em 2011, um ano depois da fundação. Entre 2011 e 2017 a Moderna levantou US$ 2 bilhões em capital de risco; a vacina contra a Covid-19 recebeu autorização de emergência nos EUA em dezembro de 2020.',
      sources: ['bancel', 'moderna'],
    },
  ],
  nubank: [
    {
      name: 'David Vélez',
      role: 'Fundador e CEO',
      person: 'david-velez',
      life: 'Nasceu em Medellín, na Colômbia, em 1982, e cresceu vendo o pai administrar uma pequena fábrica. Sonhava com Stanford e o Vale do Silício, estudou engenharia em Stanford, trabalhou com finanças em Nova York e voltou a Stanford para fazer MBA, já com a intenção de empreender.',
      idea: 'Ainda em Stanford foi recrutado pela Sequoia Capital para explorar o mercado da América Latina e a possibilidade de abrir um escritório no Brasil. Poderia ter voltado à Califórnia e seguido como investidor, mas ficou no Brasil e decidiu construir algo do zero.',
      building:
        'Fundou o Nubank em 2013, com Cristina Junqueira e Edward Wible, e lançou o cartão roxo, controlado por aplicativo, em 2014. A empresa virou unicórnio em 2018 e abriu capital na Bolsa de Nova York em dezembro de 2021.',
      sacrifices:
        'Mudou de país e de papel, de investidor a fundador, para enfrentar um mercado dominado por poucos bancos. Segundo a fonte, não era o cofundador técnico que muitos investidores esperavam.',
      sources: ['velez', 'nubank'],
    },
    {
      name: 'Cristina Junqueira',
      role: 'Cofundadora e CEO da operação nos EUA',
      person: 'cristina-junqueira',
      life: 'Nasceu em Ribeirão Preto em 1982 e se formou em engenharia de produção na USP. Em 2003 entrou na consultoria financeira e se especializou em finanças e marketing na Kellogg School of Management, nos EUA.',
      idea: 'Trabalhou em grandes instituições financeiras do país, onde aprendeu sobre meios de pagamento, antes de ser convidada por David Vélez para o time inicial do Nubank.',
      building:
        'Cofundou a empresa, que começou a operar em 2014, e hoje lidera a operação nos Estados Unidos.',
      sources: ['junqueira', 'nubank'],
    },
  ],
  'mercado-livre': [
    {
      name: 'Marcos Galperin',
      role: 'Cofundador, CEO por mais de duas décadas e presidente executivo desde 2026',
      person: 'marcos-galperin',
      life: 'Nasceu em Buenos Aires em 1971, o quarto de cinco filhos; a família era dona da SADESA, uma das maiores fabricantes de couro do mundo. Estudou no St. Andrew’s Scots School, onde jogou rúgbi, e se formou em finanças em Wharton, em 1994.',
      idea: 'Escreveu o plano de negócios em março de 1999, enquanto terminava o MBA em Stanford. A empresa foi pensada como uma versão latino-americana do eBay.',
      building:
        'As operações na Argentina começaram em agosto de 1999; a versão brasileira veio no mesmo ano. Cresceu em plataforma de e-commerce e fintech, com Mercado Pago, Mercado Crédito, Mercado Envios e Mercado Ads. A fonte não detalha as dificuldades dos primeiros anos.',
      sources: ['galperin', 'ml'],
    },
  ],
  magalu: [
    {
      name: 'Luiza Helena Trajano',
      role: 'CEO até 2015 e presidente do conselho',
      person: 'luiza-trajano',
      life: 'Nasceu em Franca (SP) e passou por vários setores, como cobrança e vendas, antes de se tornar diretora-superintendente do Magazine Luiza. Em 2021 a revista Time a listou entre as 100 mulheres mais influentes do mundo.',
      idea: 'O Magazine Luiza nasceu em 1957, quando seus tios, Luiza Trajano Donato e Pelegrino José Donato, compraram a loja de presentes A Cristaleira, em Franca.',
      building:
        'Foi CEO da rede e das empresas da holding até 2015, quando passou ao conselho. Lidera o Grupo Mulheres do Brasil, formado em 2012 e hoje com mais de quatro mil integrantes.',
      sources: ['luiza', 'magalu'],
    },
    {
      name: 'Frederico Trajano',
      role: 'CEO desde 2016',
      person: 'frederico-trajano',
      life: 'Nasceu em Franca em 1976, é terceira geração da família à frente da empresa. Formou-se em administração na FGV, em 1998, e fez pós-graduação em Stanford.',
      building:
        'É responsável pela transformação digital do Magalu, com a integração de lojas físicas e virtuais e várias aquisições, que a levaram a uma das dez maiores varejistas do país.',
      sources: ['frederico'],
    },
  ],
  ambev: [
    {
      name: 'Jorge Paulo Lemann',
      role: 'Sócio e acionista de controle',
      person: 'jorge-paulo-lemann',
      life: 'Nasceu no Rio de Janeiro em 1939. O pai, Paul Lemann, veio da Suíça para o Brasil durante uma crise econômica e fundou a fábrica de laticínios Leco. A mãe era filha do vice-cônsul da Suíça e grande exportador de cacau. Cresceu no Leblon e foi tenista profissional antes de ir para o mercado financeiro.',
      idea: 'Com sócios, criou o Banco Garantia, que se consolidou como um dos principais bancos de investimento do país. Em 1989 comprou a cervejaria Brahma.',
      building:
        'Em 1999 a Brahma se fundiu com a Antarctica para formar a Ambev, que em 2004 se uniu à belga Interbrew. Depois da venda do Garantia, em 1998, passou a investir por meio da GP Investimentos, primeira empresa de private equity do Brasil.',
      sources: ['lemann', 'ambev'],
    },
    {
      name: 'Marcel Telles',
      role: 'Sócio do Garantia e da Ambev',
      person: 'marcel-telles',
      life: 'Nasceu no Rio de Janeiro em 1950. Foi onde conheceu os futuros sócios Jorge Paulo Lemann e Carlos Alberto Sicupira.',
      building:
        'Em 1989 comprou a Brahma com os sócios; a empresa foi fundida com a Antarctica em 1999 e com a Interbrew em 2004, criando a maior cervejaria do mundo.',
      sources: ['telles', 'ambev'],
    },
    {
      name: 'Beto Sicupira',
      role: 'Sócio do Garantia e da Ambev',
      person: 'beto-sicupira',
      life: 'Nasceu no Rio de Janeiro em 1948 e começou a trabalhar ainda adolescente, num negócio de carros usados. Estudou na Harvard Business School.',
      building:
        'Com Lemann e Telles, é sócio da Anheuser-Busch InBev e das Lojas Americanas, que controlam.',
      sources: ['sicupira', 'ambev'],
    },
  ],
  embraer: [
    {
      name: 'Ozires Silva',
      role: 'Primeiro presidente e cofundador',
      person: 'ozires-silva',
      life: 'Nasceu em Bauru (SP) em 1931. Fez o curso de piloto militar na Escola de Aeronáutica em 1951, foi coronel da Força Aérea e se formou em engenharia aeronáutica no ITA. Foi ministro da Infraestrutura e das Comunicações.',
      idea: 'Liderou a equipe que projetou e construiu o avião Bandeirante, no Centro Técnico Aeroespacial, e defendeu a criação de uma empresa para produzi-lo em série.',
      building: 'A Embraer foi criada pelo governo em agosto de 1969, em São José dos Campos.',
      sacrifices:
        'Nos anos 1990 a empresa passou por crise financeira e foi privatizada em dezembro de 1994.',
      sources: ['ozires', 'embraer'],
    },
  ],
  natura: [
    {
      name: 'Luiz Seabra',
      role: 'Fundador',
      life: 'Criou a Natura em agosto de 1969, em São Paulo, abrindo uma loja e uma pequena fábrica na Vila Mariana.',
      building:
        'Em 1974 a empresa adotou a venda direta por consultoras como principal modelo de negócio.',
      sources: ['natura'],
    },
    {
      name: 'Guilherme Leal',
      role: 'Cofundador e copresidente do conselho',
      person: 'guilherme-leal',
      life: 'Nasceu em Santos em 1950, o mais novo de quatro irmãos. Formou-se em administração na USP e trabalhou em instituições financeiras e na ferrovia Fepasa.',
      idea: 'Em 1979, depois de deixar a Fepasa, tornou-se sócio da Natura, então uma pequena loja de cosméticos na rua Oscar Freire.',
      building:
        'Entre os fundadores, foi quem puxou o investimento em conservação da natureza e desenvolvimento sustentável, usando a biodiversidade brasileira como instrumento de inovação; a companhia é carbono neutro desde 2007.',
      sources: ['leal', 'natura'],
    },
    {
      name: 'Pedro Passos',
      role: 'Cofundador e copresidente do conselho',
      person: 'pedro-passos',
      life: 'Nasceu em São Paulo em 1951. Estagiou numa metalúrgica a partir de 1975, trabalhou na Fepasa por dois anos e depois numa multinacional, quando o amigo Guilherme Leal o convidou para ser sócio da Natura.',
      building:
        'Em 1983 virou gerente da YGA, de perfumaria e maquiagem; em 1988, na fusão das cinco empresas que formaram o sistema Natura, tornou-se diretor-geral e administrador-chefe.',
      sources: ['passos', 'natura'],
    },
  ],
  ifood: [
    {
      name: 'Patrick Sigrist e equipe fundadora',
      role: 'Fundadores',
      life: 'A empresa nasceu em 15 de maio de 2011, fundada por Patrick Sigrist, Eduardo Baer, Guilherme Bonifácio e Felipe Fioravante. A fonte não traz a biografia de cada um.',
      idea: 'A história do iFood começou fora do digital: em 1997, com a Disk Cook, um guia impresso de cardápios com central telefônica para receber pedidos.',
      building:
        'Entre 2011 e 2014 recebeu quatro rodadas de investimento; em 2014 a Movile virou dona majoritária, e em novembro de 2018 um aporte de US$ 500 milhões a tornou unicórnio.',
      sources: ['ifood'],
    },
  ],
  picpay: [
    {
      name: 'Anderson Chamon e dois amigos, e Eduardo Chedid',
      role: 'Fundadores e CEO desde 2024',
      life: 'O PicPay foi criado em Vitória (ES) por Anderson Chamon, hoje vice-presidente de produtos e tecnologia, e dois amigos. Eduardo Chedid é o CEO desde 2024.',
      idea: 'Simplificar pagamentos pelo celular, com transferências instantâneas e pagamento por QR code antes do Pix.',
      building:
        'Em 2015 o Banco Original comprou uma participação, o que marcou a entrada do grupo J&F, que depois passou a controlar a empresa; em janeiro de 2026 fez a oferta inicial de ações na Nasdaq, captando US$ 435 milhões.',
      sacrifices:
        'Lançado no fim de 2012, o aplicativo demorou a engrenar: só ganhou tração cerca de três anos depois. Chamon contou que, no começo, conhecia pelo nome todos os usuários e que “o foguete caiu para o lado”.',
      sources: ['picpay', 'sdPicpay'],
    },
  ],
  stone: [
    {
      name: 'André Street e Eduardo Pontes',
      role: 'Fundadores',
      life: 'Street já tinha empresas de pagamentos antes da Stone. Vendeu a Braspag, sua primeira empresa de pagamentos, e em 2010 fez os primeiros investimentos em startups, como a Moip e a CloudWalk.',
      idea: 'Fundaram a Stone em 2012, motivados pelo fim da exclusividade das maquininhas de cartão no Brasil; a empresa ajudou a quebrar o duopólio Cielo–Rede.',
      building:
        'Passaram dois anos se preparando, com licenças das bandeiras Visa e Mastercard, e entraram em operação em 2014. Em 2016 compraram a Elavon do Brasil e, em outubro de 2018, abriram capital na Nasdaq.',
      sources: ['bjStreet', 'stone'],
    },
  ],
  quintoandar: [
    {
      name: 'Gabriel Braga e André Penha',
      role: 'Cofundadores; Penha é o diretor de tecnologia (CTO)',
      life: 'Os dois se conheceram num MBA em Stanford, onde o modelo do QuintoAndar começou a ser pensado.',
      idea: 'Queriam criar algo que resolvesse um problema real da vida das pessoas, em vez de procurar emprego numa grande empresa. O resultado foi um aluguel sem fiador, seguro-fiança ou depósito caução, com fotógrafo enviado ao imóvel e visitas agendadas pelo aplicativo.',
      building:
        'Em 2013 se instalaram em Campinas (SP) e passaram dois anos testando e aprimorando o modelo antes de expandir para outras cidades. Em setembro de 2019, um aporte de US$ 250 milhões liderado pelo SoftBank os colocou entre os unicórnios; segundo Penha, o dinheiro os procurou, e eles não estavam captando.',
      sacrifices:
        'Voltaram ao Brasil cada um com uma dívida de US$ 200 mil, do MBA. “No começo todo mundo falava que o nosso negócio não fazia sentido”, disse Penha.',
      sources: ['imQuintoAndar', 'quintoandar'],
    },
  ],
  '99': [
    {
      name: 'Ariel Lambrecht, Renato Freitas e Paulo Veras',
      role: 'Fundadores',
      life: 'Os três eram da USP: Lambrecht e Freitas, colegas de curso de Mecatrônica na Escola Politécnica e sócios numa startup acadêmica de compartilhamento de documentos; Veras, outro colega da universidade, era um empreendedor com experiência de mercado.',
      idea: 'Depois de uma viagem à Alemanha, Lambrecht ficou admirado com o uso de aplicativos para pedir táxi. Contou a Freitas, e os dois levaram a ideia a Veras.',
      building:
        'Fundaram o 99 Táxi em junho de 2012, com investimento inicial de R$ 50 mil. O primeiro aporte semente, de R$ 3 milhões, veio em 2013, com seis investidores e liderança da Monashees. A série A (US$ 15 milhões) foi em fevereiro de 2015 e a B (US$ 25 milhões) em abril. Em agosto de 2016 lançou o 99Pop, para concorrer com o Uber; em janeiro de 2017 recebeu US$ 100 milhões liderados pela Didi Chuxing e, em maio, outros US$ 100 milhões. Em janeiro de 2018 foi comprada pela Didi, que já tinha cerca de 30%, por US$ 1 bilhão.',
      sources: ['mobiletime99', 'n99'],
    },
  ],
  vale: [
    {
      name: 'Eliezer Batista',
      role: 'Presidente da Vale por duas vezes',
      person: 'eliezer-batista',
      life: 'Nasceu em Nova Era (MG) em 1924 e entrou na Companhia Vale do Rio Doce como engenheiro ferroviário. Foi nomeado presidente em 1961 e atuou no Projeto Grande Carajás.',
      idea: 'Criou o conceito de “distância econômica”, que permitiu entregar minério de ferro ao Japão, pelo Porto de Tubarão, a preços competitivos com os da Austrália.',
      building:
        'Em 1962 foram assinados contratos de exportação de 15 anos com 11 siderúrgicas japonesas.',
      sources: ['batista', 'vale'],
    },
    {
      name: 'Roger Agnelli',
      role: 'Presidente da Vale de 2001 a 2011',
      person: 'roger-agnelli',
      life: 'Nasceu em São Paulo em 1959. Foi diretor-executivo do Bradesco a partir de 1998 e presidente da Bradespar em 2000.',
      building:
        'Em sua gestão, as ações da Vale se valorizaram 1.583%, e em outubro de 2005 a empresa recebeu grau de investimento, com nota superior ao risco soberano do país.',
      sources: ['agnelli', 'vale'],
    },
  ],
  xp: [
    {
      name: 'Guilherme Benchimol',
      role: 'Cofundador',
      person: 'guilherme-benchimol',
      life: 'Criou a XP Investimentos em Porto Alegre com Marcelo Maisonnave, como rede de agentes autônomos de investimento.',
      building:
        'Em 2007, com a Americainvest, a XP virou corretora; cresceu por compras (Clear, em 2014, por US$ 90 milhões; Rico, em 2016). Em 2017 o Itaú Unibanco anunciou a compra de 49,9% da XP por R$ 5,7 bilhões. Segundo ele, o sucesso até 2009 veio da capacidade de execução: “eu cuidava dos mínimos detalhes, fazia de tudo”.',
      sacrifices:
        'O pior momento foi em 2009, quando a XP deixava de ser uma simples corretora para virar uma plataforma de investimentos e já tinha cerca de 100 funcionários. “Eu era bom na execução e não sabia delegar”, disse; eram 16 horas de trabalho por dia, sete dias por semana, sem um mentor: “ninguém te ensina sobre essa fase”.',
      sources: ['imXp', 'xp'],
    },
    {
      name: 'Marcelo Maisonnave',
      role: 'Cofundador',
      person: 'marcelo-maisonnave',
      life: 'Cofundou a XP Investimentos em 2001, em Porto Alegre. A fonte do site não traz sua biografia.',
      sources: ['xp'],
    },
  ],
  weg: [
    {
      name: 'Werner Ricardo Voigt',
      role: 'Cofundador e diretor técnico',
      person: 'werner-voigt',
      life: 'Nasceu em Schroeder (SC) em 1930. Eletricista, foi um dos fundadores da WEG, em 1961.',
      idea: 'Idealizou o protótipo do motor que virou o produto de origem da WEG.',
      sources: ['voigt', 'weg'],
    },
    {
      name: 'Eggon João da Silva',
      role: 'Cofundador e primeiro presidente',
      person: 'eggon-da-silva',
      life: 'Nasceu em Schroeder (SC) em 1929, filho de Emílio da Silva, de origem açoriana, e de Magdalena Salomon, de ascendência teuto-húngara.',
      building:
        'A empresa foi fundada em 16 de setembro de 1961, em Jaraguá do Sul, como Eletromotores Jaraguá, por ele, por Voigt e pelo mecânico Geraldo Werninghaus; o nome WEG vem das iniciais dos três. Em 1968 criou o Centroweg para formar aprendizes, porque a região não tinha ensino técnico.',
      sources: ['eggon', 'weg'],
    },
  ],
  azul: [
    {
      name: 'David Neeleman',
      role: 'Fundador e primeiro CEO',
      person: 'david-neeleman',
      life: 'Brasileiro-americano, nascido em 1959. Viveu no Brasil até os cinco anos; o avô nasceu em Utah, filho de holandeses, e tinha nove lojas de conveniência.',
      idea: 'Cofundou a Morris Air, aérea de baixo custo, da qual foi presidente em 1988. Fundou cinco companhias aéreas: Morris Air, WestJet, JetBlue, Azul e Breeze.',
      building:
        'Em março de 2008 anunciou a Azul, já com encomenda de 36 jatos Embraer E-195, em contrato estimado em US$ 3 bilhões. O primeiro voo foi em 15 de dezembro de 2008, de Campinas a Salvador.',
      sacrifices:
        'Foi afastado da presidência da JetBlue, que fundou, antes de criar a Azul. Em 1993 a Morris Air foi comprada pela Southwest por US$ 130 milhões, dos quais ele recebeu US$ 25 milhões.',
      sources: ['neeleman', 'azul'],
    },
  ],
  localiza: [
    {
      name: 'Salim Mattar',
      role: 'Cofundador e ex-presidente',
      person: 'salim-mattar',
      life: 'Nasceu em Oliveira (MG) em 1948 e se formou em administração de empresas.',
      idea: 'Fundou a Localiza em 1973, com Antônio Cláudio Brandão Resende, na época do primeiro choque do petróleo, com seis fuscas usados comprados a crédito, em Belo Horizonte.',
      building:
        'Os irmãos Eugênio Pacelli Mattar e Flávio Brandão Resende também entraram como sócios. Em 1985 adotou o franchising, como resposta à crise da dívida externa. Em 2005 abriu capital.',
      sources: ['mattar', 'localiza'],
    },
  ],
  intel: [
    {
      name: 'Robert Noyce',
      role: 'Cofundador',
      person: 'robert-noyce',
      life: 'Nasceu em 1927 em Burlington, Iowa, o terceiro de quatro filhos de um pastor. Cresceu em Grinnell, estudou física no Grinnell College e se doutorou em física no MIT, em 1953.',
      idea: 'Em 1957 saiu do laboratório de William Shockley, com os “oito traidores”, e cofundou a Fairchild Semiconductor; em 1968 cofundou a Intel com Gordon Moore.',
      sacrifices:
        'Deixou a Shockley por divergência com o estilo de gestão do chefe. Na faculdade foi suspenso por um semestre depois de roubar um porco de uma fazenda e assá-lo numa festa.',
      sources: ['noyce'],
    },
    {
      name: 'Gordon Moore',
      role: 'Cofundador e ex-CEO',
      person: 'gordon-moore',
      life: 'Nasceu em 1929 e estudou química em Berkeley (1950) e no Caltech, onde se doutorou em 1954.',
      idea: 'Em 1965, diretor de pesquisa e desenvolvimento da Fairchild, observou que o número de componentes de um circuito integrado dobrava aproximadamente a cada ano; a observação ficou conhecida como lei de Moore.',
      building:
        'Em julho de 1968 fundou a NM Electronics com Robert Noyce; ela virou a Intel. Sobre o primeiro plano de negócios, disse que tinha uma página, em espaço duplo.',
      sources: ['moore'],
    },
    {
      name: 'Andy Grove',
      role: 'Terceiro funcionário e CEO',
      person: 'andy-grove',
      life: 'Nasceu na Hungria em 1936. Aos quatro anos teve escarlatina, que quase o matou e causou perda parcial da audição. Aos oito, os nazistas ocuparam o país. Na revolução de 1956, aos 20 anos, deixou a família e fugiu para a Áustria; nos EUA formou-se em engenharia química no City College de Nova York (1960) e fez doutorado em Berkeley (1963). Trabalhou como garçom de apoio num resort e conheceu a futura esposa, Eva Kastan, refugiada austríaca.',
      building:
        'Depois do doutorado trabalhou na Fairchild e, em 1968, seguiu Noyce e Moore para a Intel. Foi presidente em 1979, CEO em 1987 e presidente do conselho em 1997.',
      sacrifices:
        'Em 1985, com a demanda por chips de memória em queda por causa da concorrência japonesa a preços baixos, foi forçado a mudanças radicais: parou de produzir DRAMs e se concentrou em microprocessadores. Em 1998 deixou o cargo de CEO depois de um diagnóstico de câncer de próstata.',
      sources: ['grove'],
    },
  ],
  nintendo: [
    {
      name: 'Hiroshi Yamauchi',
      role: 'Presidente de 1949 a 2002',
      person: 'hiroshi-yamauchi',
      life: 'Nasceu em 1927. Era bisneto do fundador, Fusajiro Yamauchi, e neto do segundo presidente. O pai abandonou a família e a empresa, e Hiroshi foi escolhido como sucessor do avô. A esposa, Michiko Inaba, de família rica, ajudou a sustentar a Nintendo com um aporte financeiro.',
      idea: 'Aumentou o investimento da Nintendo em pesquisa e desenvolvimento e passou dos baralhos para os brinquedos e depois para os videogames.',
      building:
        'Sob sua presidência, a empresa abriu capital em 1962, lançou o Color TV-Game em 1977, o Donkey Kong em 1981 e levou o NES ao mercado americano em 1985.',
      sacrifices: 'Ao assumir, demitiu vários funcionários insatisfeitos.',
      sources: ['yamauchi', 'nintendo'],
    },
    {
      name: 'Shigeru Miyamoto',
      role: 'Designer de jogos',
      life: 'Entrou na equipe de Gunpei Yokoi para desenhar a carcaça dos consoles Color TV-Game. Sua criatividade se apoia no ambiente natural e na cultura regional de Sonobe, em faroestes, ficção policial e práticas xintoístas populares, segundo a fonte.',
      building:
        'Foi colocado à frente do jogo de fliperama seguinte e criou o Donkey Kong, de 1981, um dos primeiros jogos de plataforma em que o personagem podia pular.',
      sources: ['nintendo'],
    },
  ],
  nokia: [
    {
      name: 'Jorma Ollila',
      role: 'CEO de 1992 a 2006',
      person: 'jorma-ollila',
      life: 'Nasceu em 1950 na Finlândia. Foi CEO da Nokia de 1992 a 2006 e presidente do conselho de 1999 a 2012, além de presidente da Royal Dutch Shell de 2006 a 2015.',
      idea: 'Chefiou a divisão de celulares desde 1990 e, ao assumir como CEO, em janeiro de 1992, aconselhou contra vendê-la e decidiu transformar a Nokia em empresa de telecomunicações.',
      building:
        'Livrou-se de divisões como a de energia. Em novembro de 1992 saiu o Nokia 1011, primeiro celular GSM comercial; em 1998 a Nokia passou a Motorola e virou a marca mais vendida do mundo.',
      sources: ['ollila', 'nokia'],
    },
    {
      name: 'Fredrik Idestam',
      role: 'Fundador',
      person: 'fredrik-idestam',
      life: 'Engenheiro de minas, abriu em 1865 uma fábrica de celulose às margens das corredeiras de Tammerkoski, perto de Tampere, na Finlândia, então Grão-Ducado sob o Império Russo.',
      idea: 'Em 1871, com o amigo Leo Mechelin, criou a Nokia Ab, com nome tirado do segundo moinho.',
      sacrifices:
        'Aposentou-se em 1896, deixando Mechelin como presidente da empresa, que depois entrou na geração de eletricidade, algo a que Idestam era contrário.',
      sources: ['nokia'],
    },
  ],
  itau: [
    {
      name: 'Alfredo Egydio de Souza Aranha',
      role: 'Fundador do Banco Central de Crédito',
      person: 'alfredo-egydio-de-souza-aranha',
      life: 'Fundou em 30 de dezembro de 1943 o banco que deu origem ao Itaú. A fonte do site não traz sua biografia.',
      building:
        'O banco foi autorizado a operar em 1944, abriu a primeira agência em 2 de janeiro de 1945 e mudou de nome em 1952, para Banco Federal de Crédito, por recomendação do governo federal.',
      sources: ['itau'],
    },
    {
      name: 'Fundadores do Banco Itaú',
      role: 'José Balbino Siqueira, Jorge Dias de Oliva e Joaquim Mário de Souza Meirelles',
      life: 'Fundaram em 1944 o Banco Itaú, em Itaú de Minas (MG); a fonte do site não traz a biografia deles.',
      building:
        'O banco se uniu ao Banco Federal de Crédito em 1964 e, a partir daí, passou por fusões com o Banco Sul Americano do Brasil (1966) e o Banco da América (1969).',
      sources: ['itau'],
    },
  ],
  petrobras: [
    {
      name: 'Idálio Sardenberg',
      role: 'Presidente da Petrobras em 1960',
      life: 'General, presidiu a empresa em meados de 1960, quando recebeu o relatório do geólogo Walter Link. A Petrobras foi criada por lei, e não por um fundador; a fonte do site não traz biografias de seus presidentes.',
      idea: 'O Relatório Link concluiu que havia poucas perspectivas de petróleo na Amazônia e que a empresa deveria concentrar a busca no litoral.',
      sacrifices:
        'Nos primeiros anos a empresa se frustrou com descobertas inicialmente promissoras, como a de Nova Olinda do Norte, em 1955.',
      sources: ['petrobras'],
    },
  ],
  gol: [
    {
      name: 'Constantino de Oliveira Júnior',
      role: 'Fundador e presidente da Gol',
      person: 'constantino-de-oliveira-junior',
      life: 'Segundo a memória publicada pelo NeoFeed após sua morte, em 24 de janeiro de 2026, aos 57 anos, ele fundou a Gol e era filho de Nenê Constantino, fundador do grupo de ônibus Comporte (Breda). Em 2022 foi um dos criadores da holding Abra.',
      idea: 'A Gol nasceu com o modelo de baixo custo, para levar o avião a mais brasileiros. Foi apresentada ao público em 5 de janeiro de 2001, num hotel em São Paulo.',
      building:
        'A estreia comercial foi em 15 de janeiro de 2001, num Boeing 737-700 de Brasília a Congonhas. Em 24 de junho de 2004, a Gol fez a primeira oferta pública de ações de uma companhia aérea brasileira.',
      sacrifices:
        'Sob sua gestão, a companhia passou pelo acidente do voo 1907, em setembro de 2006 (colisão de um Boeing 737 com um jato Legacy 600), e pela pandemia de covid-19. A Gol fechou 2007 no vermelho.',
      sources: ['gol', 'neofeedGol'],
    },
    {
      name: 'Nenê Constantino',
      role: 'Fundador do grupo Comporte (Breda), pai do fundador da Gol',
      person: 'nene-constantino',
      life: 'Fundou o grupo de ônibus que deu origem à Expresso União, em 1957, segundo o NeoFeed. A Wikipédia o cita como fundador da Gol; a memória do NeoFeed atribui a fundação da companhia ao filho, Constantino de Oliveira Júnior.',
      sources: ['gol', 'neofeedGol'],
    },
  ],
  renner: [
    {
      name: 'Antônio Jacob Renner',
      role: 'Fundador do Grupo A.J. Renner',
      person: 'antonio-jacob-renner',
      life: 'A família Renner morava em São Sebastião do Caí, a 60 km de Porto Alegre. Antônio Jacob Renner decidiu investir na indústria e abriu uma fábrica no bairro Navegantes, que produzia capas de lã para homens.',
      idea: 'O grupo plantou linho, matéria-prima de trajes masculinos, o que inspirou o primeiro conceito: “Renner, a boa roupa, ponto a ponto”.',
      building:
        'Em 1922 abriu o primeiro posto de venda da fábrica, e em 1945 inaugurou a primeira loja de departamentos, a Otávio Rocha. A fonte do site não traz as dificuldades enfrentadas.',
      sources: ['renner'],
    },
  ],
  hotmart: [
    {
      name: 'João Pedro Resende',
      role: 'Cofundador e CEO',
      person: 'joao-pedro-resende',
      life: 'Interessou-se por tecnologia ainda adolescente, movido pelos videogames, e se formou em ciência da computação na PUC-MG. Antes da Hotmart, criou com outros dois sócios a MobWorks, de aplicativos móveis e jogos, em 2004, quando os celulares não tinham tela colorida, 3G, GPS nem WiFi. Passou depois por empresas de software de Belo Horizonte, como desenvolvedor, líder técnico, arquiteto de sistemas e gerente de projetos.',
      idea: 'Com amigos de jogos online, mantinha um site e um fórum sobre games e assumiu a monetização do site. Ali aprendeu marketing, conheceu programas de afiliados e escreveu um e-book sobre tráfego na internet, a primeira venda de um produto digital. Criou a Hotmart para resolver os problemas que ele mesmo viveu ao vender seu produto.',
      building:
        'Em fevereiro de 2011, ele e o sócio pediram demissão para se dedicar à empresa, que naquele mês teve o recorde de faturamento de R$ 182. A Hotmart foi lançada em abril de 2011 e, quatro meses depois, venceu o concurso “Sua Ideia Vale 1 Milhão”, do Buscapé, segundo ele (a Wikipédia data a vitória em 2010). Teve dois processos de investimento e passou de zero a mais de 240 funcionários, dando lucro, segundo seu relato de 2017.',
      sacrifices:
        'Largou o emprego com economias que duravam um ano, o prazo para o negócio dar certo. A MobWorks fechou depois de dois anos e meio, com saldo zero e algum prejuízo, porque cheques a receber não foram compensados; os três sócios eram técnicos e sem experiência comercial, e a empresa entregou vendas e marketing a uma agência, o que ele chama de uma das piores decisões. Daí tirou a lição de nunca delegar o comercial e o marketing a terceiros.',
      sources: ['tecmundoHotmart', 'hotmart'],
    },
    {
      name: 'Mateus Bicalho',
      role: 'Cofundador',
      person: 'mateus-bicalho',
      life: 'Associou-se a João Pedro Resende para criar a plataforma e, com ele, pediu demissão em fevereiro de 2011 para se dedicar à empresa em tempo integral. A fonte do site não traz sua biografia.',
      sources: ['tecmundoHotmart', 'hotmart'],
    },
  ],
  'coca-cola': [
    {
      name: 'John Stith Pemberton',
      role: 'Criador da Coca-Cola',
      person: 'john-pemberton',
      life: 'Coronel confederado ferido na Guerra Civil, tinha formação em medicina e ficou dependente de morfina. Procurou um substituto para a droga e, em 1885, registrou na sua farmácia em Columbus (Geórgia) o French Wine Coca.',
      idea: 'O tônico pode ter sido inspirado no sucesso do Vin Mariani, vinho de coca franco-corso, mas incluía a noz de cola africana, fonte da cafeína. Em 1886, a lei seca de Atlanta o levou a criar a versão sem álcool, a Coca-Cola.',
      building:
        'Vendeu a bebida como remédio, “cura” para vício em morfina, indigestão e dores de cabeça. Em janeiro de 1888 formou uma sociedade com quatro empresários de Atlanta, e a Coca-Cola Company de 1888 foi registrada com participação do filho dele, Charley.',
      sacrifices:
        'Morreu em 16 de agosto de 1888, de câncer de estômago, depois de vender a participação nos direitos. Em 1914 surgiu a acusação de que sua assinatura no documento de venda foi falsificada, versão que algumas fontes atribuem ao filho.',
      sources: ['pemberton', 'cocaHistory'],
    },
    {
      name: 'Asa Griggs Candler',
      role: 'Dono e construtor da Coca-Cola Company',
      person: 'asa-candler',
      life: 'Nasceu em 30 de dezembro de 1851, em Villa Rica (Geórgia), numa família de 11 filhos. Era farmacêutico em Atlanta e foi prefeito da cidade de 1916 a 1919.',
      idea: 'Em abril de 1888 comprou um terço da fórmula e, em agosto, os direitos restantes; ao todo, investiu cerca de US$ 2.300 na bebida. Antes de ficar com o nome Coca-Cola, vendeu uma versão sob os nomes Yum Yum e Koke, que não pegaram.',
      building:
        'Abriu a Coca-Cola Company em 1892 e montou fábricas de xarope em Dallas (1894), Chicago e Los Angeles (1895), Filadélfia (1897) e Nova York (1899). Em 1899 deixou outros dois empresários engarrafarem a bebida por US$ 1.',
      sacrifices:
        'Percebeu depois que o contrato de engarrafamento foi “um grave erro”: sem prazo, ele travou o preço da bebida em 5 centavos por décadas e gerou problemas legais.',
      sources: ['candler', 'cocaHistory'],
    },
    {
      name: 'Robert W. Woodruff',
      role: 'Presidente de 1923 a 1955',
      person: 'robert-woodruff',
      life: 'Nasceu em 6 de dezembro de 1889, em Columbus (Geórgia), filho de Ernest Woodruff. Foi reprovado na Georgia Tech e passou por Emory. Aos 19 anos, recusando ofertas do pai, trabalhou como operário numa fundição, foi demitido depois de um ano e voltou à empresa até chegar a vendas.',
      building:
        'Foi eleito presidente da Coca-Cola em 1923, depois que o pai liderou a compra da empresa em 1919. Expandiu a companhia e levou a bebida ao resto do mundo, além de incentivar o consumo em casa com o pacote de seis garrafas.',
      sources: ['woodruff', 'cocaHistory'],
    },
  ],
  xiaomi: [
    {
      name: 'Lei Jun',
      role: 'Fundador, presidente e CEO',
      person: 'lei-jun',
      life: 'Nasceu em 16 de dezembro de 1969 em Xiantao (Hubei), filho de professores; o pai ganhava US$ 7 por mês. Desde criança gostava de desmontar e montar rádios, e fez a primeira lâmpada elétrica da aldeia com duas pilhas, uma lâmpada e uma caixa de madeira. Formou-se em ciência da computação na Universidade de Wuhan em 1991.',
      idea: 'Depois de passar pela Kingsoft e pelo site Joyo.com, vendido à Amazon por US$ 75 milhões em 2004, Lei estava insatisfeito com os celulares das outras fabricantes e achou que podia fazer um produto melhor.',
      building:
        'Fundou a Xiaomi em 2010 com seis sócios, entre eles Lin Bin, do Google China, e Zhou Guangping, da Motorola. O primeiro produto foi o sistema MIUI, em agosto de 2010; o Mi 1 saiu em agosto de 2011. Em 2018 a empresa abriu capital em Hong Kong.',
      sacrifices:
        'Em dezembro de 2007 deixou a presidência da Kingsoft por “motivos de saúde”, segundo a fonte. A Xiaomi deixou o Brasil em 2016, um ano depois de chegar.',
      sources: ['leijun', 'xiaomi'],
    },
  ],
}
