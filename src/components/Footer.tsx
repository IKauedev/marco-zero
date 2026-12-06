import Link from 'next/link'
import { Marca } from './Brand'

export function Footer() {
  return (
    <footer className="ft">
      <div className="big d">
        Todo começo <em style={{ color: 'inherit', WebkitTextStroke: '0' }}>tem fonte</em>
      </div>
      <div className="ft-cols">
        <div>
          <h4>Explorar</h4>
          <Link href="/empresas/">Empresas</Link>
          <Link href="/pessoas/">Pessoas</Link>
          <Link href="/colecoes/">Coleções</Link>
        </div>
        <div>
          <h4>Ferramentas</h4>
          <Link href="/linha-do-tempo/">Linha do tempo</Link>
          <Link href="/comparador/">Comparador</Link>
          <Link href="/mapa/">Mapa-múndi</Link>
          <Link href="/quiz/">Quiz</Link>
        </div>
        <div>
          <h4>Confiança</h4>
          <Link href="/fontes/">Fontes e método</Link>
        </div>
        <div>
          <Marca size={48} />
        </div>
      </div>
      <small>
        Marco Zero é um projeto independente e informativo, sem recomendação de investimento. Os
        textos resumem fontes públicas; valores e datas podem mudar, confira sempre na fonte. Logos
        são marcas dos respectivos donos, usadas só para identificar a empresa (créditos na página
        Fontes e método). Design inspirado em flymedia.ai, sem vínculo com a Fly Media.
      </small>
    </footer>
  )
}
