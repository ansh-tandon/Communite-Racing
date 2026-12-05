// Seasonal themes: a short window of the year when the site dresses up. Colours swap through CSS variables on
// <html data-season> (styles/index.css); decorations check isSeason(). Dates are India time, like the league.

export type Season = 'muertos' | 'diwali' | 'vegas' | 'qatar' | 'abudhabi';

/** Día de Muertos, the Mexico City GP weekend: 31 Oct to 7 Nov, India time. */
export function seasonAt(now: Date = new Date()): Season | null {
  const ist = new Date(now.getTime() + 330 * 60_000); // UTC+5:30, read with the UTC getters
  const m = ist.getUTCMonth(), d = ist.getUTCDate();
  // Diwali 2026 is 8 Nov. It runs to 6 am on the 9th so the São Paulo GP (10:30 pm to past midnight) stays lit.
  if (ist.getUTCFullYear() === 2026 && m === 10 && (d === 8 || (d === 9 && ist.getUTCHours() < 6))) return 'diwali';
  // Las Vegas GP: lights out 9:30 am IST on Sun 22 Nov (Saturday night on the Strip). Until 6 pm that day.
  if (ist.getUTCFullYear() === 2026 && m === 10 && (d === 21 || (d === 22 && ist.getUTCHours() < 18))) return 'vegas';
  // Qatar GP: a night race under the Lusail floodlights, lights out 9:30 pm IST on Sun 29 Nov. Until 6 am on the 30th.
  if (ist.getUTCFullYear() === 2026 && m === 10 && (d === 29 || (d === 30 && ist.getUTCHours() < 6))) return 'qatar';
  // Abu Dhabi GP, the season finale: a twilight race at Yas Marina, lights out 6:30 pm IST on Sun 6 Dec. Until 6 am on the 7th.
  if (ist.getUTCFullYear() === 2026 && m === 11 && (d === 6 || (d === 7 && ist.getUTCHours() < 6))) return 'abudhabi';
  return (m === 9 && d === 31) || (m === 10 && d <= 7) ? 'muertos' : null;
}

export const season = seasonAt();

export function applySeason(): void {
  if (season) document.documentElement.dataset.season = season;
  const bar = season === 'diwali' ? '#140A1A' : season === 'vegas' ? '#0A0814' : season === 'qatar' ? '#120A0F' : season === 'abudhabi' ? '#0B1424' : null;
  if (bar) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bar);
}
