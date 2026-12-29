import { money, type Order } from './basket.ts';

export function receipt(root: HTMLElement, o: Order) {
  const row = (a: string, b: string, cls = '') => {
    const li = document.createElement('li');
    if (cls) li.className = cls;
    const x = document.createElement('span');
    x.textContent = a;
    const y = document.createElement('span');
    y.textContent = b;
    if (cls) y.className = 'figure';
    li.append(x, y);
    return li;
  };
  const ul = document.createElement('ul');
  ul.append(
    ...o.lines.map((l) => row(`${l.qty} × ${l.name}, ${l.detail}`, money(l.qty * l.price))),
    row(`Delivery to ${o.city}`, money(o.delivery)),
    row('To pay in cash', money(o.goods + o.delivery), 'all'),
  );
  root.replaceChildren(ul);
}
