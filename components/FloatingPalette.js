'use client'

import { useEffect, useRef, useState } from 'react'
import { PALETTES } from './PalettePicker'

export default function FloatingPalette() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('ember')
  const rootRef = useRef(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aapr-palette')
      if (saved && PALETTES.some((p) => p.id === saved)) setActive(saved)
    } catch {}
  }, [])

  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    function onClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  function choose(id) {
    setActive(id)
    document.documentElement.dataset.palette = id
    try {
      localStorage.setItem('aapr-palette', id)
    } catch {}
    setOpen(false)
  }

  return (
    <div className="floating-palette" ref={rootRef}>
      {open && (
        <div className="floating-palette-menu" role="menu" aria-label="Choose colour palette">
          {PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              role="menuitemradio"
              aria-checked={active === p.id}
              className={`floating-palette-option${active === p.id ? ' active' : ''}`}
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
      )}
      <button
        type="button"
        className="floating-palette-toggle"
        aria-label="Change colour palette"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 10 10c0 2.2-1.8 2-3 2h-2.5a2 2 0 0 0-1.5 3.3c.5.5 1 1.1.9 1.7-.1 1.2-.8 2-2 2z" />
          <circle cx="13.5" cy="6.5" r=".6" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".6" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".6" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".6" fill="currentColor" />
        </svg>
      </button>
    </div>
  )
}
