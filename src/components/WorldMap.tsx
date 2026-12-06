'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import type { MarkerClusterGroup } from 'leaflet'
import type {} from 'leaflet.markercluster'
import type { Map as LeafletMap, Marker, Polyline } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import { COMPANIES } from '@/lib/catalog'
import type { Company } from '@/data/types'

const SAO_PAULO: [number, number] = [-23.55, -46.63]
const PLACE_ZOOM = 12

export function WorldMapPage() {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<LeafletMap | null>(null)
  const markers = useRef<Record<string, Marker>>({})
  const routes = useRef<Polyline[]>([])
  const cluster = useRef<MarkerClusterGroup | null>(null)
  const [selected, setSelected] = useState<Company | null>(null)
  const [showRoutes, setShowRoutes] = useState(false)
  const sorted = useMemo(() => [...COMPANIES].sort((a, b) => a.name.localeCompare(b.name)), [])

  useEffect(() => {
    let cancelled = false
    let instance: LeafletMap | null = null
    ;(async () => {
      const L = (await import('leaflet')).default
      await import('leaflet.markercluster')
      if (cancelled || !box.current) return
      instance = L.map(box.current, { worldCopyJump: true, minZoom: 2, scrollWheelZoom: false })
      map.current = instance
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Colaboradores do OpenStreetMap</a>',
      }).addTo(instance)

      // Companies that started in the same city share a cluster that opens (spiderfies) on click.
      const group = L.markerClusterGroup({ maxClusterRadius: 40, spiderfyOnMaxZoom: true })
      for (const company of COMPANIES) {
        const marker = L.marker(company.coord, {
          title: `${company.name} · ${company.city}`,
          alt: company.name,
          icon: L.divIcon({
            className: 'pin-icon',
            html: `<span>${company.short}</span>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17],
          }),
        })
        group.addLayer(marker)
        marker.on('click', () => setSelected(company))
        markers.current[company.slug] = marker
      }
      instance.addLayer(group)
      cluster.current = group
      instance.fitBounds(L.latLngBounds(COMPANIES.map((c) => c.coord)).pad(0.15))

      // The wheel only zooms the map after the first click, so the page can still scroll.
      instance.on('click', () => instance?.scrollWheelZoom.enable())
      instance
        .getContainer()
        .addEventListener('mouseleave', () => instance?.scrollWheelZoom.disable())

      for (const company of COMPANIES.filter((c) => c.brazil && c.country !== 'Brasil')) {
        const line = L.polyline([company.coord, SAO_PAULO], {
          color: '#ffd60a',
          weight: 2,
          dashArray: '6 6',
          opacity: 0,
        }).addTo(instance)
        line.bindTooltip(`${company.name} chega ao Brasil em ${company.brazil!.year}`)
        routes.current.push(line)
      }
    })()
    return () => {
      cancelled = true
      instance?.remove()
      map.current = null
      markers.current = {}
      routes.current = []
    }
  }, [])

  useEffect(() => {
    for (const line of routes.current) line.setStyle({ opacity: showRoutes ? 0.9 : 0 })
  }, [showRoutes])

  useEffect(() => {
    for (const [slug, marker] of Object.entries(markers.current)) {
      marker.getElement()?.classList.toggle('on', slug === selected?.slug)
    }
  }, [selected])

  const goTo = (company: Company) => {
    setSelected(company)
    const target = map.current
    if (!target) return
    target.flyTo(company.coord, PLACE_ZOOM, { duration: 1.2 })
    // Companies from the same city are grouped; open the group so the pin is visible.
    target.once('moveend', () => {
      const marker = markers.current[company.slug]
      if (marker) cluster.current?.zoomToShowLayer(marker)
    })
  }
  const reset = () => {
    setSelected(null)
    map.current?.flyTo([20, 0], 2, { duration: 1 })
  }

  return (
    <div className="map-wrap">
      <div className="map-tools">
        <label>
          <span className="sr-only">Ir para uma empresa</span>
          <select
            value={selected?.slug ?? ''}
            onChange={(e) => {
              const company = COMPANIES.find((c) => c.slug === e.target.value)
              if (company) goTo(company)
            }}
          >
            <option value="">Ir para uma empresa…</option>
            {sorted.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} · {c.city}
              </option>
            ))}
          </select>
        </label>
        <label className="map-check">
          <input
            type="checkbox"
            checked={showRoutes}
            onChange={(e) => setShowRoutes(e.target.checked)}
          />
          Mostrar chegada ao Brasil
        </label>
        <button type="button" className="map-reset" onClick={reset}>
          Ver o mundo todo
        </button>
      </div>
      <div className="map-grid">
        <div
          ref={box}
          className="map"
          role="application"
          aria-label="Mapa interativo com a cidade de origem de cada empresa. Use os botões de mais e menos ou o teclado para aproximar."
        />
        <aside className="map-card" aria-live="polite">
          {selected ? (
            <>
              <p className="tag">{selected.sector}</p>
              <h2 className="d">{selected.name}</h2>
              <dl>
                <dt>Onde nasceu</dt>
                <dd>
                  {selected.city}, {selected.country}
                </dd>
                {selected.originPlace && (
                  <>
                    <dt>Local exato</dt>
                    <dd>{selected.originPlace}</dd>
                  </>
                )}
                <dt>Fundação</dt>
                <dd>{selected.founded}</dd>
                <dt>Coordenadas</dt>
                <dd>
                  {selected.coord[0].toFixed(2)}, {selected.coord[1].toFixed(2)} (centro da cidade)
                </dd>
              </dl>
              <div className="map-actions">
                <button type="button" className="pill" onClick={() => goTo(selected)}>
                  Aproximar da cidade
                </button>
                <Link className="pill ghost" href={`/empresas/${selected.slug}/`}>
                  Ver a história
                </Link>
              </div>
              <p className="note">
                O ponto marca o centro da cidade. Onde a fonte informa o lugar exato (garagem,
                apartamento, lanchonete), ele aparece em “Local exato”.
              </p>
            </>
          ) : (
            <>
              <h2 className="d">Escolha um ponto</h2>
              <p>
                Clique em um marcador ou use a lista acima. O mapa aproxima até o nível da rua e
                mostra a cidade e, quando há fonte, o local exato onde a empresa começou (garagem,
                apartamento, lanchonete).
              </p>
              <p className="note">
                Arraste para mover. Clique no mapa para ligar o zoom pela rolagem.
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
