import type { Source } from './types.ts'
import { EXTRA_SOURCES } from './sources-extra.ts'

const w = (t: string, p: string): Source => ({
  title: `${t} (Wikipédia)`,
  url: `https://en.wikipedia.org/wiki/${p}`,
})

const wp = (t: string, p: string): Source => ({
  title: `${t} (Wikipédia)`,
  url: `https://pt.wikipedia.org/wiki/${p}`,
})

export const SOURCES: Record<string, Source> = {
  ...EXTRA_SOURCES,
  spacex: w('SpaceX', 'SpaceX'),
  starlink: w('Starlink', 'Starlink'),
  musk: w('Elon Musk', 'Elon_Musk'),
  tesla: w('Tesla, Inc.', 'Tesla,_Inc.'),
  nubank: w('Nubank', 'Nubank'),
  velez: w('David Vélez', 'David_V%C3%A9lez'),
  amazon: w('Amazon', 'Amazon_(company)'),
  bezos: w('Jeff Bezos', 'Jeff_Bezos'),
  nvidia: w('Nvidia', 'Nvidia'),
  huang: w('Jensen Huang', 'Jensen_Huang'),
  ml: w('Mercado Libre', 'Mercado_Libre'),
  galperin: w('Marcos Galperin', 'Marcos_Galperin'),
  apple: w('Apple Inc.', 'Apple_Inc.'),
  jobs: w('Steve Jobs', 'Steve_Jobs'),
  cook: w('Tim Cook', 'Tim_Cook'),
  google: w('Google', 'Google'),
  alphabet: w('Alphabet Inc.', 'Alphabet_Inc.'),
  page: w('Larry Page', 'Larry_Page'),
  googleAntitrust: w('Google LLC v. United States (busca)', 'United_States_v._Google_LLC_(2020)'),
  meta: w('Meta Platforms', 'Meta_Platforms'),
  facebook: w('Facebook', 'Facebook'),
  zuck: w('Mark Zuckerberg', 'Mark_Zuckerberg'),
  microsoft: w('Microsoft', 'Microsoft'),
  gates: w('Bill Gates', 'Bill_Gates'),
  msAntitrust: w('United States v. Microsoft', 'United_States_v._Microsoft_Corp.'),
  netflix: w('Netflix', 'Netflix'),
  hastings: w('Reed Hastings', 'Reed_Hastings'),
  spotify: w('Spotify', 'Spotify'),
  ek: w('Daniel Ek', 'Daniel_Ek'),
  airbnb: w('Airbnb', 'Airbnb'),
  chesky: w('Brian Chesky', 'Brian_Chesky'),
  uber: w('Uber', 'Uber'),
  kalanick: w('Travis Kalanick', 'Travis_Kalanick'),
  openai: w('OpenAI', 'OpenAI'),
  altman: w('Sam Altman', 'Sam_Altman'),
  magalu: w('Magazine Luiza', 'Magazine_Luiza'),
  luiza: w('Luiza Helena Trajano', 'Luiza_Trajano'),
  ambev: w('Ambev', 'Ambev'),
  lemann: w('Jorge Paulo Lemann', 'Jorge_Paulo_Lemann'),
  embraer: w('Embraer', 'Embraer'),
  ozires: w('Ozires Silva', 'Ozires_Silva'),
  natura: w('Natura &Co', 'Natura_%26_Co'),
  ifood: w('iFood', 'IFood'),
  picpay: w('PicPay', 'PicPay'),
  stone: wp('Stone (fintech)', 'Stone_(fintech)'),
  quintoandar: wp('QuintoAndar', 'QuintoAndar'),
  n99: wp('99 (aplicativo)', '99_(aplicativo)'),
  vale: w('Vale S.A.', 'Vale_S.A.'),
  brumadinho: w('Desastre de Brumadinho', 'Brumadinho_dam_disaster'),
  unicornio: w('Unicórnio (finanças)', 'Unicorn_(finance)'),
  // Investor relations (financial and operating data)
  irAmazon: {
    title: 'Amazon: relações com investidores (relatórios anuais)',
    url: 'https://ir.aboutamazon.com/',
  },
  irNvidia: { title: 'Nvidia: relações com investidores', url: 'https://investor.nvidia.com/' },
  irNubank: { title: 'Nubank: relações com investidores', url: 'https://www.investidores.nu/' },
  irTesla: { title: 'Tesla: relações com investidores', url: 'https://ir.tesla.com/' },
  irApple: { title: 'Apple: relações com investidores', url: 'https://investor.apple.com/' },
  irAlphabet: { title: 'Alphabet: relações com investidores', url: 'https://abc.xyz/investor/' },
  irMeta: { title: 'Meta: relações com investidores', url: 'https://investor.atmeta.com/' },
  irMicrosoft: {
    title: 'Microsoft: relações com investidores',
    url: 'https://www.microsoft.com/en-us/investor',
  },
  irNetflix: { title: 'Netflix: relações com investidores', url: 'https://ir.netflix.net/' },
  irSpotify: {
    title: 'Spotify: relações com investidores',
    url: 'https://investors.spotify.com/',
  },
  irAirbnb: { title: 'Airbnb: relações com investidores', url: 'https://investors.airbnb.com/' },
  irUber: { title: 'Uber: relações com investidores', url: 'https://investor.uber.com/' },
  irMl: {
    title: 'Mercado Libre: relações com investidores',
    url: 'https://investor.mercadolibre.com/',
  },
  harvard: w('Facemash', 'Facemash'),
  yahooFb: w('Facebook, Inc. (história)', 'History_of_Facebook'),
  loopt: w('Loopt', 'Loopt'),
  scour: w('Scour', 'Scour,_Inc.'),
  nv1: w('NV1', 'NV1'),
  dos: w('MS-DOS', 'MS-DOS'),
  qwikster: w('Qwikster', 'Qwikster'),
  teslaSec: w('SEC contra Elon Musk (2018)', 'Elon_Musk'),
  ftcMeta: w(
    'Escândalo Facebook–Cambridge Analytica',
    'Facebook%E2%80%93Cambridge_Analytica_data_scandal',
  ),
  ftcAmazon: w('Amazon (empresa), disputas judiciais', 'Amazon_(company)'),
}

export function getSource(id: string): Source {
  const f = SOURCES[id]
  if (!f) throw new Error(`Fonte inexistente: ${id}`)
  return f
}
