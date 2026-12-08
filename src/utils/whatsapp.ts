export interface BookingDraft {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  preferences: string[];
  guestName: string;
  notes: string;
}

const SHORT_MONTHS_ES = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

const SHORT_WEEKDAYS_ES = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function parseIsoDateLocal(isoDate: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [y, m, d] = isoDate.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return null;
  }
  return parsed;
}

/**
 * Returns default check-in (upcoming Friday) and check-out (Sunday, 2 nights).
 */
export function getDefaultDates(referenceDate: Date = new Date()): {
  checkIn: string;
  checkOut: string;
} {
  const base = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
  );
  const day = base.getDay(); // 0 = Sun ... 5 = Fri ... 6 = Sat
  let daysUntilFriday = (5 - day + 7) % 7;
  if (daysUntilFriday === 0) {
    daysUntilFriday = 7;
  }
  const friday = new Date(base);
  friday.setDate(base.getDate() + daysUntilFriday);

  const sunday = new Date(friday);
  sunday.setDate(friday.getDate() + 2);

  return {
    checkIn: toIsoDate(friday),
    checkOut: toIsoDate(sunday),
  };
}

/**
 * Calculates positive whole nights between two YYYY-MM-DD dates, or 0 if invalid/inverted.
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseIsoDateLocal(checkIn);
  const end = parseIsoDateLocal(checkOut);
  if (!start || !end) return 0;

  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  const diffDays = Math.round((utcEnd - utcStart) / 86_400_000);
  return diffDays > 0 ? diffDays : 0;
}

/**
 * Formats an ISO YYYY-MM-DD date in concise Argentine Spanish, e.g. "vie 11 dic".
 */
export function formatShortDateEs(isoDate: string): string {
  const date = parseIsoDateLocal(isoDate);
  if (!date) return isoDate;
  const weekday = SHORT_WEEKDAYS_ES[date.getDay()];
  const day = date.getDate();
  const month = SHORT_MONTHS_ES[date.getMonth()];
  return `${weekday} ${day} ${month}`;
}

/**
 * Builds a clear, human WhatsApp inquiry message for Cabañas Aoniken owners.
 */
export function buildWhatsAppMessage(draft: BookingDraft): string {
  const nights = calculateNights(draft.checkIn, draft.checkOut);
  const checkInLabel = formatShortDateEs(draft.checkIn);
  const checkOutLabel = formatShortDateEs(draft.checkOut);

  const guestParts: string[] = [
    `${draft.adults} ${draft.adults === 1 ? 'adulto' : 'adultos'}`,
  ];
  if (draft.children > 0) {
    guestParts.push(
      `${draft.children} ${draft.children === 1 ? 'menor' : 'menores'}`,
    );
  }

  const lines: string[] = [
    'Hola! Quería consultar disponibilidad en Cabañas Aoniken (San José de Jáchal).',
    '',
    nights > 0
      ? `• Estadía: del ${checkInLabel} al ${checkOutLabel} (${nights} ${nights === 1 ? 'noche' : 'noches'})`
      : `• Fechas estimadas: ingreso ${checkInLabel} / salida ${checkOutLabel}`,
    `• Huéspedes: ${guestParts.join(' y ')}`,
  ];

  if (draft.preferences.length > 0) {
    lines.push(`• Preferencias: ${draft.preferences.join(', ')}`);
  }

  const cleanNotes = draft.notes.trim();
  if (cleanNotes) {
    lines.push(`• Comentario: ${cleanNotes}`);
  }

  const cleanName = draft.guestName.trim();
  if (cleanName) {
    lines.push('');
    lines.push(`Gracias! Soy ${cleanName}.`);
  } else {
    lines.push('');
    lines.push('¡Muchas gracias!');
  }

  return lines.join('\n');
}

/**
 * Builds the encoded https://wa.me URL from digits and message text.
 */
export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const normalizedDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${normalizedDigits}?text=${encodeURIComponent(message)}`;
}
