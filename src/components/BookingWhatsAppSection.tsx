import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  type BookingDraft,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateNights,
  formatShortDateEs,
} from '../utils/whatsapp';
import { useReveal } from '../hooks/useReveal';

interface BookingWhatsAppSectionProps {
  draft: BookingDraft;
  onChange: (updater: (prev: BookingDraft) => BookingDraft) => void;
}

export function BookingWhatsAppSection({
  draft,
  onChange,
}: BookingWhatsAppSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const nights = calculateNights(draft.checkIn, draft.checkOut);
  const isValidRange = nights > 0;
  const message = buildWhatsAppMessage(draft);
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    message,
  );

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const togglePreference = (chip: string) => {
    onChange((prev) => {
      const exists = prev.preferences.includes(chip);
      return {
        ...prev,
        preferences: exists
          ? prev.preferences.filter((item) => item !== chip)
          : [...prev.preferences, chip],
      };
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <section
      id="consultar"
      ref={ref}
      className="bg-jarilla py-20 text-sand sm:py-24"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: context & live WhatsApp preview */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-sand/75">
                Reserva directa · Sin intermediarios
              </p>
              <h2 className="font-display text-3xl leading-[1.12] tracking-tight text-card sm:text-4xl">
                Consultá tu fecha en{' '}
                <em className="font-normal italic">30 segundos</em>
              </h2>
              <p className="text-base leading-relaxed text-sand/85">
                Elegí tus fechas y acompañantes. Armamos el mensaje listo para
                enviar directo por WhatsApp a los dueños de Cabañas Aoniken, sin
                comisiones ni formularios perdidos.
              </p>
            </div>

            {/* Live WhatsApp Bubble Preview */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand/70">
                  Vista previa del mensaje
                </span>
                <span className="rounded-full border border-sand/25 bg-sand/10 px-2.5 py-0.5 font-mono text-[11px] text-sand">
                  {isValidRange
                    ? `${nights} ${nights === 1 ? 'noche' : 'noches'} · ${
                        draft.adults + draft.children
                      } ${
                        draft.adults + draft.children === 1
                          ? 'persona'
                          : 'personas'
                      }`
                    : 'Revisar fechas'}
                </span>
              </div>

              <div className="rounded-2xl border border-sand/15 bg-card p-5 text-ink shadow-sm">
                <div className="mb-3 flex items-center justify-between border-b border-mineral/70 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-jarilla text-card">
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        {siteConfig.business.name}
                      </p>
                      <p className="font-mono text-[10px] text-ink-muted">
                        {siteConfig.contact.displayPhone}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-jarilla-soft">
                    En vivo
                  </span>
                </div>

                <pre
                  data-testid="whatsapp-preview"
                  className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink"
                >
                  {message}
                </pre>
              </div>

              {siteConfig.contact.isDemoNumber && (
                <p className="text-xs leading-relaxed text-sand/70">
                  {siteConfig.contact.demoNote}
                </p>
              )}
            </div>
          </div>

          {/* Right column: interactive builder form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-mineral/40 bg-card p-6 text-ink shadow-sm sm:p-8">
              <div className="space-y-6">
                {/* Dates */}
                <div>
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-medium text-ink">
                      1. Fechas de estadía
                    </h3>
                    {isValidRange && (
                      <span className="font-mono text-xs text-jarilla-soft">
                        {formatShortDateEs(draft.checkIn)} →{' '}
                        {formatShortDateEs(draft.checkOut)} · {nights}{' '}
                        {nights === 1 ? 'noche' : 'noches'}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Fecha de ingreso
                      </span>
                      <input
                        type="date"
                        value={draft.checkIn}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            checkIn: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-mineral bg-sand px-3.5 py-2.5 text-sm font-medium text-ink transition-colors focus:border-terracotta focus:outline-none"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Fecha de salida
                      </span>
                      <input
                        type="date"
                        value={draft.checkOut}
                        min={draft.checkIn}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            checkOut: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-mineral bg-sand px-3.5 py-2.5 text-sm font-medium text-ink transition-colors focus:border-terracotta focus:outline-none"
                      />
                    </label>
                  </div>

                  {!isValidRange && (
                    <p
                      role="alert"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-terracotta-dark"
                    >
                      <AlertCircle className="h-4 w-4" strokeWidth={1.75} />
                      La fecha de salida debe ser posterior a la fecha de
                      ingreso.
                    </p>
                  )}
                </div>

                {/* Guests steppers */}
                <div className="border-t border-mineral/70 pt-6">
                  <h3 className="mb-3 font-display text-xl font-medium text-ink">
                    2. Quiénes viajan
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Adults */}
                    <div className="flex items-center justify-between rounded-xl border border-mineral bg-sand px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-ink">Adultos</p>
                        <p className="text-xs text-ink-muted">Desde 13 años</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          aria-label="Disminuir adultos"
                          disabled={draft.adults <= 1}
                          onClick={() =>
                            onChange((prev) => ({
                              ...prev,
                              adults: Math.max(1, prev.adults - 1),
                            }))
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-mineral bg-card text-ink transition-colors hover:bg-limestone disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                        <span
                          data-testid="adults-count"
                          className="w-6 text-center font-mono text-sm font-medium text-ink"
                        >
                          {draft.adults}
                        </span>
                        <button
                          type="button"
                          aria-label="Aumentar adultos"
                          disabled={draft.adults >= 10}
                          onClick={() =>
                            onChange((prev) => ({
                              ...prev,
                              adults: Math.min(10, prev.adults + 1),
                            }))
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-mineral bg-card text-ink transition-colors hover:bg-limestone disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="flex items-center justify-between rounded-xl border border-mineral bg-sand px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-ink">Menores</p>
                        <p className="text-xs text-ink-muted">Hasta 12 años</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          aria-label="Disminuir menores"
                          disabled={draft.children <= 0}
                          onClick={() =>
                            onChange((prev) => ({
                              ...prev,
                              children: Math.max(0, prev.children - 1),
                            }))
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-mineral bg-card text-ink transition-colors hover:bg-limestone disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                        <span
                          data-testid="children-count"
                          className="w-6 text-center font-mono text-sm font-medium text-ink"
                        >
                          {draft.children}
                        </span>
                        <button
                          type="button"
                          aria-label="Aumentar menores"
                          disabled={draft.children >= 8}
                          onClick={() =>
                            onChange((prev) => ({
                              ...prev,
                              children: Math.min(8, prev.children + 1),
                            }))
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-mineral bg-card text-ink transition-colors hover:bg-limestone disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div className="border-t border-mineral/70 pt-6">
                  <h3 className="mb-3 font-display text-xl font-medium text-ink">
                    3. Necesidades del viaje{' '}
                    <span className="font-sans text-xs font-normal text-ink-muted">
                      (opcional)
                    </span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {siteConfig.preferenceChips.map((chip) => {
                      const active = draft.preferences.includes(chip);
                      return (
                        <button
                          key={chip}
                          type="button"
                          aria-pressed={active}
                          onClick={() => togglePreference(chip)}
                          className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-150 active:scale-[0.98] sm:text-sm ${
                            active
                              ? 'border-jarilla bg-jarilla text-card'
                              : 'border-mineral bg-sand text-ink-muted hover:border-ink/40 hover:text-ink'
                          }`}
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Guest name and optional comment */}
                <div className="grid grid-cols-1 gap-4 border-t border-mineral/70 pt-6 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Tu nombre (opcional)
                    </span>
                    <input
                      type="text"
                      placeholder="Ej. Martín"
                      value={draft.guestName}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          guestName: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-mineral bg-sand px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-terracotta focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Consulta adicional (opcional)
                    </span>
                    <input
                      type="text"
                      placeholder="Ej. Horario estimado de llegada"
                      value={draft.notes}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          notes: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-mineral bg-sand px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-terracotta focus:outline-none"
                    />
                  </label>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-3 border-t border-mineral/70 pt-6 sm:flex-row sm:items-center">
                  {isValidRange ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-card shadow-xs transition-all duration-200 hover:bg-terracotta-dark active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={2} />
                      Enviar consulta por WhatsApp
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-mineral px-6 py-3.5 text-sm font-semibold text-ink-muted"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={2} />
                      Corregí las fechas para enviar
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-mineral bg-sand px-5 py-3.5 text-sm font-semibold text-ink transition-all duration-150 hover:bg-limestone active:scale-[0.98]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-jarilla-soft"
                          strokeWidth={2}
                        />
                        <span>¡Mensaje copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.75} />
                        <span>Copiar mensaje</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
