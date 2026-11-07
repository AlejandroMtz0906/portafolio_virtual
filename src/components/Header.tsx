import { useState } from "react"
import { nav } from "../data/site.ts"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#inicio" className="text-sm font-medium tracking-tight">
          <span className="text-accent">A.</span> Martínez
        </a>

        <nav className="hidden items-center gap-7 text-sm text-muted md:flex" aria-label="Secciones">
          {nav.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-full border border-line px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>

      {open ? (
        <nav id="menu-movil" className="border-t border-line px-5 py-2 md:hidden" aria-label="Secciones">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2.5 text-base"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
