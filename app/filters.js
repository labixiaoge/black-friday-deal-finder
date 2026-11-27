// Search, filter and sort: the state the list page reads from the hash, so a
// filtered view is a link you can share and a screenshot can open it directly.
//   #/?q=airpods&cat=Audio&store=Amazon&min=40&sort=discount
// q: free text over title, store and category. cat/store: one value or "all".
// min: minimum discount percent (0, 25, 40 or 50). sort: discount (biggest % off
// first), saving (biggest dollars off first), price (cheapest first) or
// price-desc (priciest first).

import { percentOff, savings } from './verdict.js';

export const DEFAULT_FILTER = { q: '', cat: 'all', store: 'all', min: 0, sort: 'discount' };

export function readFilter(hash) {
  const filter = { ...DEFAULT_FILTER };
  const query = (hash.split('?')[1] ?? '').split('#')[0];
  for (const [key, value] of new URLSearchParams(query)) {
    if (key === 'q') filter.q = value;
    if (key === 'cat') filter.cat = value;
    if (key === 'store') filter.store = value;
    if (key === 'min') filter.min = [0, 25, 40, 50].includes(Number(value)) ? Number(value) : 0;
    if (key === 'sort' && ['discount', 'saving', 'price', 'price-desc'].includes(value)) filter.sort = value;
  }
  return filter;
}

export function writeFilter(filter) {
  const params = new URLSearchParams();
  if (filter.q) params.set('q', filter.q);
  if (filter.cat !== 'all') params.set('cat', filter.cat);
  if (filter.store !== 'all') params.set('store', filter.store);
  if (filter.min) params.set('min', String(filter.min));
  if (filter.sort !== 'discount') params.set('sort', filter.sort);
  const query = params.toString();
  return `#/${query ? `?${query}` : ''}`;
}

export function applyFilter(all, filter) {
  const q = filter.q.trim().toLowerCase();
  const shown = all.filter(
    (d) =>
      (q === '' || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) &&
      (filter.cat === 'all' || d.category === filter.cat) &&
      (filter.store === 'all' || d.store === filter.store) &&
      percentOff(d) >= filter.min,
  );
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || savings(b) - savings(a),
    saving: (a, b) => savings(b) - savings(a) || percentOff(b) - percentOff(a),
    price: (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
  }[filter.sort];
  return [...shown].sort(by);
}
