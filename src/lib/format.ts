/** U+202F narrow no-break space — the Ukrainian thousands separator, and it never wraps. */
const THIN_NBSP = ' ';
/** U+00A0 — a normal-width space before $; U+202F leaves the sign looking cramped. */
const NBSP = ' ';

/** Prices are in US dollars; the sign follows the number, as Ukrainian listings write it. */
export function formatPrice(usd: number): string {
  const grouped = String(usd).replace(/\B(?=(\d{3})+(?!\d))/g, THIN_NBSP);
  return `${grouped}${NBSP}$`;
}

/** ISO 8601 seconds-only duration (PT32S, PT95S) as a player clock: 0:32, 1:35. */
export function formatClock(isoDuration: string): string {
  const secs = Number(isoDuration.replace(/\D/g, ''));
  return `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
}
