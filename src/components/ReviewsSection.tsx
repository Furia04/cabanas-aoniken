import { ArrowUpRight, Star } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function ReviewsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [featured, ...others] = siteConfig.reviews;

  return (
    <section
      id="resenas"
      ref={ref}
      className="border-y border-mineral/70 bg-limestone/70 py-20 sm:py-24"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header bar */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-mineral pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-jarilla-soft">
              Voces reales · Google Maps
            </p>
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-display text-5xl font-medium tracking-tight text-ink sm:text-6xl">
                {siteConfig.business.rating.toFixed(1)}
              </span>
              <div className="space-y-1">
                <div
                  className="flex items-center gap-1 text-terracotta"
                  aria-label="4.3 de 5 estrellas"
                >
                  {[0, 1, 2, 3, 4].map((index) => (
                    <Star
                      key={index}
                      className={`h-4 w-4 ${
                        index < 4
                          ? 'fill-terracotta text-terracotta'
                          : 'fill-terracotta/40 text-terracotta'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-ink-muted">
                  Basado en {siteConfig.business.reviewCount} opiniones reales
                  ({siteConfig.business.fiveStarCount} de 5 estrellas)
                </p>
              </div>
            </div>
          </div>

          <a
            href={siteConfig.business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-mineral bg-card px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-sand md:self-auto"
          >
            Ver ficha en Google Maps
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>

        {/* Asymmetric quote layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <blockquote className="flex flex-col justify-between rounded-2xl border border-mineral bg-card p-7 sm:p-9 lg:col-span-7">
            <p className="font-display text-2xl leading-[1.32] font-normal italic text-ink sm:text-3xl">
              “{featured.quote}”
            </p>
            <footer className="mt-8 flex items-center justify-between border-t border-mineral/70 pt-4">
              <div>
                <p className="text-sm font-semibold text-ink">
                  {featured.author}
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  {featured.meta}
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-terracotta">
                {featured.highlight}
              </span>
            </footer>
          </blockquote>

          <div className="flex flex-col justify-between divide-y divide-mineral lg:col-span-5">
            {others.map((review) => (
              <blockquote key={review.author} className="py-5 first:pt-0 last:pb-0">
                <p className="text-base leading-relaxed text-ink">
                  “{review.quote}”
                </p>
                <footer className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">
                    {review.author}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {review.meta}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
