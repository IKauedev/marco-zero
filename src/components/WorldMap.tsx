import Link from 'next/link'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import world from 'world-atlas/countries-110m.json'
import { EMPRESAS } from '@/lib/dados'

const W = 960,
  H = 500
const proj = geoNaturalEarth1().fitSize([W, H], { type: 'Sphere' })
const path = geoPath(proj)
const topo = world as unknown as Topology<{
  land: GeometryCollection
  countries: GeometryCollection
}>
const land = path(feature(topo, topo.objects.countries)) ?? ''
const SP: [number, number] = [-46.63, -23.55]

export function MapaMundi() {
  const pinos = EMPRESAS.map((e) => ({ e, p: proj([e.coord[1], e.coord[0]]) as [number, number] }))
  const sp = proj(SP) as [number, number]
  return (
    <div className="map">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Mapa-múndi com a cidade de origem de cada empresa. Linhas tracejadas mostram a chegada ao Brasil."
      >
        <path className="land" d={land} />
        {pinos
          .filter(({ e }) => e.brasil && e.pais !== 'Brasil')
          .map(({ e, p }) => (
            <path
              key={e.slug}
              className="route"
              d={`M${p[0]},${p[1]} Q${(p[0] + sp[0]) / 2},${Math.min(p[1], sp[1]) - 90} ${sp[0]},${sp[1]}`}
            >
              <title>{`${e.nome} chega ao Brasil em ${e.brasil!.ano}`}</title>
            </path>
          ))}
        {pinos.map(({ e, p }) => (
          <Link key={e.slug} href={`/empresas/${e.slug}/`}>
            <circle className="pin" cx={p[0]} cy={p[1]} r={7}>
              <title>{`${e.nome} · ${e.cidade}, ${e.pais} (${e.fundacao})`}</title>
            </circle>
          </Link>
        ))}
      </svg>
    </div>
  )
}
