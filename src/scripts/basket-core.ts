/** Basket arithmetic, free of the browser so it can be tested. */
export interface Line {
  id: string;
  qty: number;
}
type Catalogue = Map<string, { price: number }>;

const clamp = (qty: number, max: number) => Math.min(max, Math.max(0, Math.trunc(qty) || 0));

/** Stored baskets can be old or edited by hand: keep only lines we still sell. */
export function cleanLines(raw: unknown, catalogue: Catalogue, max: number): Line[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: Line[] = [];
  for (const item of raw) {
    const id = item?.id;
    const qty = clamp(Number(item?.qty), max);
    if (typeof id !== 'string' || !catalogue.has(id) || seen.has(id) || qty === 0) continue;
    seen.add(id);
    out.push({ id, qty });
  }
  return out;
}

export function setLine(lines: Line[], id: string, qty: number, max: number): Line[] {
  const q = clamp(qty, max);
  if (q === 0) return lines.filter((l) => l.id !== id);
  return lines.some((l) => l.id === id) ? lines.map((l) => (l.id === id ? { id, qty: q } : l)) : [...lines, { id, qty: q }];
}

export const total = (lines: Line[], catalogue: Catalogue) =>
  lines.reduce((sum, l) => sum + l.qty * (catalogue.get(l.id)?.price ?? 0), 0);

export const count = (lines: Line[]) => lines.reduce((sum, l) => sum + l.qty, 0);

/** Moroccan numbers: 06 12 34 56 78, +212 612345678, 00212... */
export function moroccanPhone(input: string): string | null {
  const digits = input.replace(/[\s().-]/g, '');
  const m = digits.match(/^(?:\+212|00212|0)0?([5-7]\d{8})$/);
  return m ? `+212${m[1]}` : null;
}

export function orderRef(date: Date, random: () => number): string {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const tail = Array.from({ length: 5 }, () => letters[Math.floor(random() * letters.length)]).join('');
  const day = [date.getFullYear() % 100, date.getMonth() + 1, date.getDate()].map((x) => String(x).padStart(2, '0')).join('');
  return `SH-${day}-${tail}`;
}
