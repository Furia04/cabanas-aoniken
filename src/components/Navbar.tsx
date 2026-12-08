import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const NAV_LINKS = [
  { href: '#experiencia', label: 'La experiencia' },
  { href: '#cabanas', label: 'Cabañas' },
  { href: '#entorno', label: 'Entorno' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-mineral/70 bg-sand/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="group flex items-baseline gap-2.5 focus-visible:rounded-sm"
        >
          <span className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-terracotta">
            {siteConfig.business.shortName}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted sm:inline">
            Jáchal · San Juan
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#consultar"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-card shadow-xs transition-all duration-200 hover:bg-terracotta-dark active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Consultar disponibilidad</span>
            <span className="sm:hidden">Consultar</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mineral bg-card text-ink transition-colors hover:bg-limestone md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Menú móvil"
          className="border-t border-mineral/70 bg-sand px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-limestone"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
