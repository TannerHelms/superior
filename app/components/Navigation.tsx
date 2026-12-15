'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from './Brand'

const links = [ ['/', 'Home'], ['/services', 'Services'], ['/about', 'About us'] ]

export default function Navigation() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    if (!open) return
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])

  return (
    <header ref={header} className="siteHeader" onKeyDown={e => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onClick={e => { if ((e.target as Element).closest('a')) setOpen(false) }}>
      <div className="wrap navBar">
        <Brand />
        <button className="menuToggle" ref={toggle} aria-controls="navigation" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" data-open={open}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
          ))}
          <Link className="btn" href="/contact" aria-current={path === '/contact' ? 'page' : undefined}>
            Get in touch <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
