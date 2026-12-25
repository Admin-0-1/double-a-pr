'use client'

import { useEffect, useState } from 'react'

export const PALETTES = [
  { id: 'ember', label: 'Ember', swatches: ['#f7f2e8', '#e0521f', '#0e3b2e'] },
  { id: 'midnight', label: 'Midnight', swatches: ['#0b0b0d', '#2f8f85', '#d978ab'] },
  { id: 'ocean', label: 'Ocean', swatches: ['#eef3f8', '#1d4e7a', '#2563a8'] },
]

export default function PalettePicker() {
  const [active, setActive] = useState('ember')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aapr-palette')
      if (saved && PALETTES.some((p) => p.id === saved)) setActive(saved)
    } catch {}
  }, [])

  function choose(id) {
    setActive(id)
    document.documentElement.dataset.palette = id
    try {
      localStorage.setItem('aapr-palette', id)
    } catch {}
  }

  return (
    <div className="palette-picker" role="group" aria-label="Colour palette">
      <span className="palette-label">Palette</span>
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          className={`palette-btn${active === p.id ? ' active' : ''}`}
          aria-pressed={active === p.id}
          onClick={() => choose(p.id)}
        >
          <span className="palette-swatches" aria-hidden="true">
            {p.swatches.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </span>
          {p.label}
        </button>
      ))}
    </div>
  )
}
