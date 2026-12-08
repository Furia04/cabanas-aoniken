import {
  Accessibility,
  ArrowRight,
  Car,
  Flame,
  HeartHandshake,
  Tv,
  Utensils,
  Wind,
} from 'lucide-react';
import { type AmenityItem, siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';

const ICON_MAP: Record<AmenityItem['icon'], typeof Wind> = {
  wind: Wind,
  utensils: Utensils,
  flame: Flame,
  car: Car,
  tv: Tv,
  wifi: Tv,
  heart: HeartHandshake,
  accessibility: Accessibility,
};

export function CabinsAmenities() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section id="cabanas" ref={ref} className="bg-sand py-20 sm:py-24">
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-jarilla-soft">
              Equipamiento real
            </p>
            <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              Todo lo necesario para descansar cómodo, sin promesas de más
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            Espacios funcionales de ladrillo visto y techos de madera, pensados
            para viajeros en ruta, familias y escapadas de fin de semana.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Wide Photo Showcase (7 cols) */}
          <div className="overflow-hidden rounded-2xl border border-mineral bg-card lg:col-span-7">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={siteConfig.images.dormitorio.src}
                alt={siteConfig.images.dormitorio.alt}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-mineral/70 p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-medium text-ink">
                  Dormitorios amplios y silenciosos
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {siteConfig.images.dormitorio.caption}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-mineral bg-sand px-3 py-1 font-mono text-[11px] text-ink">
                  Split frío/calor
                </span>
                <span className="rounded-full border border-mineral bg-sand px-3 py-1 font-mono text-[11px] text-ink">
                  Ropa de cama
                </span>
              </div>
            </div>
          </div>

          {/* Verified Amenities List Card (5 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-mineral bg-card p-6 sm:p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                En cada cabaña y predio
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                Comodidades incluidas
              </h3>

              <ul className="mt-6 divide-y divide-mineral/70">
                {siteConfig.amenities.map((item) => {
                  const Icon = ICON_MAP[item.icon];
                  return (
                    <li key={item.id} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-mineral bg-sand text-jarilla">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Bottom Asymmetric Pair: Accessibility (5 cols) + Quincho Invite (7 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-mineral bg-limestone p-6 sm:p-7 lg:col-span-5">
            <div className="space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-jarilla text-card">
                <Accessibility className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <h3 className="font-display text-xl font-medium text-ink">
                Entrada accesible en planta baja
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                Cabañas desarrolladas en una sola planta con acceso apto para
                personas en silla de ruedas y circulación directa desde la
                cochera cubierta.
              </p>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-jarilla-soft">
              Verificado en ficha de Google Maps
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-mineral bg-card p-6 sm:p-7 lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
              <div className="space-y-3 sm:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                  Asado & tarde cuyana
                </p>
                <h3 className="font-display text-2xl font-medium text-ink">
                  Quincho de caña con parrilla de ladrillo
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Después de recorrer Huaco o Cuesta del Viento, el quincho
                  techado ofrece sombra fresca para prender el fuego y guardar
                  el vehículo bajo techo.
                </p>
              </div>
              <div className="sm:col-span-4 sm:text-right">
                <a
                  href="#consultar"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-card transition-colors hover:bg-terracotta-dark active:scale-[0.98]"
                >
                  Consultar fecha
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
