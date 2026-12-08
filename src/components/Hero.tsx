import { ArrowDownRight, Calendar, MapPin, Star, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { type BookingDraft, calculateNights } from '../utils/whatsapp';

interface HeroProps {
  draft: BookingDraft;
  onChange: (updater: (prev: BookingDraft) => BookingDraft) => void;
}

export function Hero({ draft, onChange }: HeroProps) {
  const nights = calculateNights(draft.checkIn, draft.checkOut);
  const totalGuests = draft.adults + draft.children;

  const handleQuickSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const target = document.getElementById('consultar');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-sand pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 5 / 7 Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-jarilla-soft">
              {siteConfig.business.regionEyebrow}
            </p>

            <h1 className="font-display text-4xl leading-[1.06] font-medium tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
              Silencio serrano y{' '}
              <em className="font-normal italic text-terracotta">
                hospitalidad real
              </em>{' '}
              en Jáchal.
            </h1>

            <p className="max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
              Cabañas sencillas, limpias y equipadas al pie de las sierras de
              San Juan. Un descanso honesto atendido directamente por sus
              dueños, a minutos del centro y sobre el paso de la Ruta 40.
            </p>

            {/* Anchored Google Maps proof & location link */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#resenas"
                className="inline-flex items-center gap-2 rounded-full border border-mineral bg-card px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink/40"
              >
                <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" />
                <span>
                  {siteConfig.business.rating} en Google Maps ·{' '}
                  {siteConfig.business.reviewCount} opiniones
                </span>
              </a>

              <a
                href="#ubicacion"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-ink-muted transition-colors hover:text-terracotta"
              >
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                Cómo llegar
              </a>
            </div>
          </div>

          {/* Framed Hero Photography */}
          <div className="lg:col-span-7">
            <figure className="overflow-hidden rounded-2xl border border-mineral bg-card shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={siteConfig.images.hero.src}
                  alt={siteConfig.images.hero.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-mineral/70 bg-card px-4 py-3 text-xs text-ink-muted sm:px-5">
                <span>{siteConfig.images.hero.caption}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink">
                  {siteConfig.business.coordinates.display}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Quick Stay Bar synced with #consultar */}
        <form
          onSubmit={handleQuickSubmit}
          aria-label="Selector rápido de fechas y huéspedes"
          className="mt-10 rounded-2xl border border-mineral bg-card p-4 shadow-xs sm:p-5 lg:mt-12"
        >
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <label className="block space-y-1.5 lg:col-span-3">
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <Calendar className="h-3.5 w-3.5 text-terracotta" />
                Ingreso
              </span>
              <input
                type="date"
                aria-label="Fecha de ingreso rápida"
                value={draft.checkIn}
                onChange={(e) =>
                  onChange((prev) => ({ ...prev, checkIn: e.target.value }))
                }
                className="w-full rounded-xl border border-mineral bg-sand px-3 py-2.5 text-sm font-medium text-ink focus:border-terracotta focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5 lg:col-span-3">
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <Calendar className="h-3.5 w-3.5 text-terracotta" />
                Salida
              </span>
              <input
                type="date"
                aria-label="Fecha de salida rápida"
                value={draft.checkOut}
                min={draft.checkIn}
                onChange={(e) =>
                  onChange((prev) => ({ ...prev, checkOut: e.target.value }))
                }
                className="w-full rounded-xl border border-mineral bg-sand px-3 py-2.5 text-sm font-medium text-ink focus:border-terracotta focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5 lg:col-span-3">
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <Users className="h-3.5 w-3.5 text-terracotta" />
                Huéspedes
              </span>
              <select
                aria-label="Cantidad total de adultos"
                value={draft.adults}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    adults: Number(e.target.value),
                  }))
                }
                className="w-full rounded-xl border border-mineral bg-sand px-3 py-2.5 text-sm font-medium text-ink focus:border-terracotta focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'adulto' : 'adultos'}
                    {draft.children > 0
                      ? ` + ${draft.children} ${
                          draft.children === 1 ? 'menor' : 'menores'
                        }`
                      : ''}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
              <span className="font-mono text-[11px] text-ink-muted">
                {nights > 0
                  ? `${nights} ${nights === 1 ? 'noche' : 'noches'} · ${totalGuests} ${
                      totalGuests === 1 ? 'persona' : 'personas'
                    }`
                  : 'Elegí fechas válidas'}
              </span>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-card transition-all duration-200 hover:bg-terracotta-dark active:scale-[0.98]"
              >
                Armar consulta
                <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
