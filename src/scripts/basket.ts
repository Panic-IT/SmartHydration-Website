import { shopDrinks, imageSize, packLabel, priceOf, sizeOf } from '../data/drinks.ts';
import { shop } from '../config.ts';
import { cleanLines, setLine, total, count, type Line } from './basket-core.ts';

const KEY = 'sh-basket';
const ORDERS = 'sh-orders';

export interface Order {
  ref: string;
  date: string;
  city: string;
  payment: string;
  lines: { name: string; detail: string; qty: number; price: number }[];
  goods: number;
  delivery: number;
  sent: boolean;
}

/** Every sellable line, by id such as "shai/mint". */
interface Item {
  id: string;
  slug: string;
  name: string;
  detail: string;
  price: number;
  image: string;
  size: number[];
}
export const catalogue = new Map<string, Item>(
  shopDrinks.flatMap((d) =>
      d.variants.map((v) => [
        `${d.slug}/${v.id}`,
        {
          id: `${d.slug}/${v.id}`,
          slug: d.slug,
          name: d.name,
          detail: v.name === sizeOf(d, v) ? packLabel(d) : `${v.name}, ${sizeOf(d, v)}, ${packLabel(d)}`,
          price: priceOf(d, v),
          image: v.image,
          size: imageSize(v.image),
        },
      ] as [string, Item]),
    ),
);

export const money = (n: number) => `${shop.currency} ${n.toLocaleString('en-GB')}`;

const html = document.documentElement;
/** Links made in the browser follow the same base as the ones in the page. */
export const url = (path: string) => (html.dataset.root ?? '/') + path + (path && !path.includes('.') ? (html.dataset.index ?? '') : '');

function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '') as T;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const lines = (): Line[] => cleanLines(load<unknown>(KEY, []), catalogue, shop.maxPerLine);
export const goodsTotal = () => total(lines(), catalogue);

function store(next: Line[]) {
  const ok = save(KEY, next);
  document.dispatchEvent(new CustomEvent('basket'));
  return ok;
}
export const set = (id: string, qty: number) => store(setLine(lines(), id, qty, shop.maxPerLine));
export const add = (id: string, qty: number) => set(id, (lines().find((l) => l.id === id)?.qty ?? 0) + qty);
export const clear = () => store([]);

export const orders = (): Order[] => {
  const all = load<unknown>(ORDERS, []);
  return Array.isArray(all) ? (all as Order[]) : [];
};
export const remember = (o: Order) => save(ORDERS, [o, ...orders()].slice(0, 20));

export function paintCount() {
  const n = count(lines());
  document.querySelectorAll<HTMLElement>('[data-basket-count]').forEach((el) => {
    el.textContent = String(n);
    el.hidden = n === 0;
  });
  document.querySelectorAll<HTMLElement>('[data-basket-label]').forEach((el) => {
    el.textContent = n === 1 ? '1 item in your basket' : `${n} items in your basket`;
  });
}
