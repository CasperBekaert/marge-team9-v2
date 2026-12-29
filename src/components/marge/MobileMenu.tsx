'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

type MenuProps = { links: readonly (readonly [string, string])[] }

export function MobileMenu({ links }: MenuProps) {
  const menu = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const details = menu.current
    if (!details) return

    const closeOutside = (event: Event) => {
      if (details.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false
      }
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !details.open) return
      details.open = false
      details.querySelector('summary')?.focus()
    }

    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  // The header stays mounted when the user follows a link.
  const close = () => {
    if (menu.current) menu.current.open = false
  }

  return (
    <details className="mobile-menu" ref={menu}>
      <summary>Menu</summary>
      <nav aria-label="Mobiel menu">
        {links.map(([href, label]) => (
          <Link key={href} href={href} onNavigate={close}>
            {label}
          </Link>
        ))}
        <Link href="/project" onNavigate={close}>
          Over Marge
        </Link>
      </nav>
    </details>
  )
}
