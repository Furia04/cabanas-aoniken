import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function SurroundingsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section id="entorno" ref={ref} className="bg-sand py-20 sm:py-24">
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-jarilla-soft">
              Guía de entorno · Norte de San Juan
            </p>
            <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              Qué hacer saliendo desde Cabañas Aoniken
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            Distancias reales desde San José de Jáchal para armar tu recorrido
            sin apuro.
          </p>
        </div>

        {/* Panoramic Editorial Feature */}
        <figure className="mb-12 overflow-hidden rounded-2xl border border-mineral bg-card">
          <div className="aspect-[16/10] w-full overflow-hidden sm:aspect-[21/9]">
            <img
              src={siteConfig.images.entorno.src}
              alt={siteConfig.images.entorno.alt}
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-mineral/70 px-5 py-3 text-xs text-ink-muted">
            <span>{siteConfig.images.entorno.caption}</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-terracotta">
              Ruta Nacional 40 & Ruta Provincial 49
            </span>
          </figcaption>
        </figure>

        {/* Numbered Road Ledger */}
        <ol className="divide-y divide-mineral border-y border-mineral">
          {siteConfig.surroundings.map((spot) => (
            <li
              key={spot.index}
              className="grid grid-cols-1 items-baseline gap-3 py-5 md:grid-cols-12 md:gap-6"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-mono text-xs font-medium text-terracotta">
                  {spot.index}
                </span>
                <h3 className="font-display text-xl font-medium text-ink">
                  {spot.name}
                </h3>
              </div>

              <div className="md:col-span-2">
                <span className="inline-block rounded-full border border-mineral bg-card px-3 py-1 font-mono text-xs font-medium text-ink">
                  {spot.distance}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-ink-muted md:col-span-5">
                {spot.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
