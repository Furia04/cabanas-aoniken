import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function EssenceSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="experiencia"
      ref={ref}
      className="border-y border-mineral/70 bg-limestone py-20 sm:py-24"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Narrative (5 cols) */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-jarilla-soft">
                La experiencia Aoniken
              </p>
              <h2 className="font-display text-3xl leading-[1.12] tracking-tight text-ink sm:text-4xl">
                Un refugio honesto para{' '}
                <em className="font-normal italic">frenar el viaje</em>
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                Quienes eligen San José de Jáchal no buscan ruido ni artificios:
                buscan silencio de madrugada, aire seco de montaña, cama
                prolija y alguien del otro lado que te reciba como en casa.
              </p>
              <p>
                En Cabañas Aoniken las mañanas arrancan frente a las sierras y
                las tardes terminan bajo el quincho de caña, con el auto a
                resguardo y la tranquilidad de tratar directo con sus
                propietarios.
              </p>
            </div>

            {/* Key editorial facts separated by mineral hairlines */}
            <dl className="grid grid-cols-1 divide-y divide-mineral border-y border-mineral sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Reputación
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium text-ink">
                  {siteConfig.business.rating} ★
                </dd>
                <dd className="text-xs text-ink-muted">34 reseñas reales</dd>
              </div>
              <div className="py-4 sm:px-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Reserva
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium text-ink">
                  Directa
                </dd>
                <dd className="text-xs text-ink-muted">Trato con dueños</dd>
              </div>
              <div className="py-4 sm:pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Corredor
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium text-ink">
                  RN 40
                </dd>
                <dd className="text-xs text-ink-muted">Paso estratégico</dd>
              </div>
            </dl>
          </div>

          {/* Staggered Photo Diptych (7 cols) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <figure className="overflow-hidden rounded-2xl border border-mineral bg-card">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={siteConfig.images.quincho.src}
                  alt={siteConfig.images.quincho.alt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="border-t border-mineral/70 px-4 py-3 font-mono text-[11px] tracking-wide text-ink-muted">
                {siteConfig.images.quincho.caption}
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-mineral bg-card sm:mt-10">
              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[3/4]">
                <img
                  src={siteConfig.images.interior.src}
                  alt={siteConfig.images.interior.alt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="border-t border-mineral/70 px-4 py-3 font-mono text-[11px] tracking-wide text-ink-muted">
                {siteConfig.images.interior.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
