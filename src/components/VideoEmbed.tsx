'use client'

import { useState } from 'react'
import type { Video } from '@/data/types'

export function VideoEmbed({ video }: { video: Video }) {
  const [active, setActive] = useState(false)
  return (
    <figure className="box" style={{ margin: 0 }}>
      <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#000' }}>
        {active ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            aria-label={`Reproduzir: ${video.title}`}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              border: 0,
              padding: 0,
              cursor: 'pointer',
              background: `center / cover url(https://i.ytimg.com/vi/${video.id}/hqdefault.jpg)`,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: 'grid',
                placeItems: 'center',
                width: 64,
                height: 64,
                margin: 'auto',
                borderRadius: '50%',
                background: '#ffd60a',
                color: '#0a0a0a',
                fontSize: 26,
              }}
            >
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption style={{ marginTop: 10, fontSize: 14 }}>
        <strong>{video.title}</strong>
        <br />
        <span style={{ opacity: 0.7 }}>
          {video.channel} ·{' '}
          <a
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            abrir no YouTube
          </a>
        </span>
      </figcaption>
    </figure>
  )
}
