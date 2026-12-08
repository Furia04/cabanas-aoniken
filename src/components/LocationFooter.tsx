import { Compass, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function LocationFooter() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <>
      <section
        id="ubicacion"
        ref={ref}
        className="border-t border-mineral/70 bg-limestone/60 py-20 sm:py-24"
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="mb-10 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-jarilla-soft">
              Ubicación & Llegada
            </p>
            <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              En San José de Jáchal, con paso rápido desde Ruta 40
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Embedded Map */}
            <div className="overflow-hidden rounded-2xl border border-mineral bg-card lg:col-span-7">
              <div className="aspect-[4/3] w-full sm:aspect-[16/10]">
                <iframe
                  title="Mapa de ubicación de Cabañas Aoniken en San José de Jáchal, San Juan"
                  src={siteConfig.business.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            {/* Coordinates & directions card */}
            <div className="flex flex-col justify-between rounded-2xl border border-mineral bg-card p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta">
                    <MapPin className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {siteConfig.business.name}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {siteConfig.business.tagline}
                    </p>
                  </div>
                </div>

                <dl className="space-y-4 border-y border-mineral/70 py-5 text-sm">
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                    <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Plus Code
                    </dt>
                    <dd className="font-mono text-xs font-medium text-ink">
                      {siteConfig.business.plusCode}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                    <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Coordenadas
                    </dt>
                    <dd className="font-mono text-xs font-medium text-ink">
                      {siteConfig.business.coordinates.display}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                    <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Accesibilidad
                    </dt>
                    <dd className="text-xs font-medium text-jarilla-soft">
                      Entrada apta para silla de ruedas
                    </dd>
                  </div>
                </dl>

                <p className="text-sm leading-relaxed text-ink-muted">
                  A minutos de la plaza principal de San José de Jáchal, ideal
                  como parada nocturna en el corredor Norte–Cuyo de la Ruta 40
                  o como base tranquila para recorrer Huaco y Rodeo.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={siteConfig.business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-card transition-colors hover:bg-jarilla active:scale-[0.98]"
                >
                  <Compass className="h-4 w-4" strokeWidth={1.75} />
                  Abrir ruta en Google Maps
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                </a>

                <a
                  href="#consultar"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-mineral bg-sand px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-limestone"
                >
                  <MessageCircle className="h-4 w-4 text-terracotta" />
                  Consultar disponibilidad
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-mineral bg-sand py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-xl font-semibold text-ink">
              {siteConfig.business.name}
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {siteConfig.business.plusCode} · {siteConfig.business.rating} ★ (
              {siteConfig.business.reviewCount} opiniones)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-ink-muted">
            <a href="#experiencia" className="hover:text-ink">
              La experiencia
            </a>
            <a href="#cabanas" className="hover:text-ink">
              Cabañas
            </a>
            <a href="#consultar" className="hover:text-ink">
              Consultar
            </a>
            <a href="#entorno" className="hover:text-ink">
              Entorno
            </a>
            <a href="#ubicacion" className="hover:text-ink">
              Ubicación
            </a>
          </div>
        </div>
      </footer>

      {/* Discreet floating WhatsApp shortcut */}
      <a
        href="#consultar"
        aria-label="Ir al consultor de WhatsApp"
        className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full border border-card/20 bg-jarilla px-4 py-3 text-xs font-semibold text-card shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta active:scale-[0.98]"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2} />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
