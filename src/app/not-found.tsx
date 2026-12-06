import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="pagehead">
      <div className="wrap">
        <p className="tag">Erro 404</p>
        <h1 className="d">
          Página <em>não encontrada</em>
        </h1>
        <p style={{ marginBottom: 24 }}>Essa história ainda não foi contada.</p>
        <Link className="pill" href="/">
          Voltar ao início
        </Link>
      </div>
    </div>
  )
}
