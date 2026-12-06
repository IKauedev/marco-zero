import Link from 'next/link'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import world from 'world-atlas/countries-110m.json'
import { COMPANIES } from '@/lib/catalog'

const W = 960,
  H = 500
const proj = geoNaturalEarth1().fitSize([W, H], { type: 'Sphere' })
const path = geoPath(proj)
const top = world as unknown as Topology<{
  land: GeometryCollection
  countries: GeometryCollection
}>
const land = path(feature(top, top.objects.countries)) ?? ''
const SP: [number, number] = [-46.63, -23.55]

export function WorldMapPage() {
  const pins = COMPANIES.map((e) => ({ e, p: proj([e.coord[1], e.coord[0]]) as [number, number] }))
  const sp = proj(SP) as [number, number]
  return (
    <div className="map">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Mapa-múndi com a cidade de origem de cada empresa. Linhas tracejadas mostram a chegada ao Brasil."
      >
        <path className="land" d={land} />
        {pins
          .filter(({ e }) => e.brazil && e.country !== 'Brasil')
          .map(({ e, p }) => (
            <path
              key={e.slug}
              className="route"
              d={`M${p[0]},${p[1]} Q${(p[0] + sp[0]) / 2},${Math.min(p[1], sp[1]) - 90} ${sp[0]},${sp[1]}`}
            >
              <title>{`${e.name} chega ao Brasil em ${e.brazil!.year}`}</title>
            </path>
          ))}
        {pins.map(({ e, p }) => (
          <Link key={e.slug} href={`/empresas/${e.slug}/`}>
            <circle className="pin" cx={p[0]} cy={p[1]} r={7}>
              <title>{`${e.name} · ${e.city}, ${e.country} (${e.founded})`}</title>
            </circle>
          </Link>
        ))}
      </svg>
    </div>
  )
}
