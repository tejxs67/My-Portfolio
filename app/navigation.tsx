'use client'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
export default function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="navigation"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        aria-expanded={open}
        aria-label="Navigation menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'open' : ''}>
        {[
          'Experience',
          'Projects',
          'Skills',
          'Education',
          'Certifications',
          'Contact',
        ].map((name) => (
          <a
            key={name}
            href={'#' + name.toLowerCase()}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
        ))}
      </nav>
    </div>
  )
}
