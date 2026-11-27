// HTML for each page, built from the deal data. Every value is escaped before it
// goes into the page. A deal card shows everything a shopper needs at a glance:
// the verdict, the product, the store, the sale price, the usual price, the
// discount, what is saved, when the price was checked, where it was read, and the
// link to the store. The list page keeps its filter controls in the page itself,
// so a screenshot shows the search and filters working.

import { CATEGORIES, STORES } from './data.js';
import { checkTime, percentOff, savings, usd, verdictHint, verdictLabel } from './verdict.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function options(values, current, allLabel) {
  const all = `<option value="all"${current === 'all' ? ' selected' : ''}>${allLabel}</option>`;
  return (
    all +
    values.map((v) => `<option${current === v ? ' selected' : ''}>${escape(v)}</option>`).join('')
  );
}

export function dealCard(d) {
  return `<article class="card">
  <p class="verdict verdict-${escape(d.verdict)}" title="${escape(verdictHint(d))}">${escape(verdictLabel(d))}</p>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(savings(d))}</p>
  <p class="checked">Checked ${escape(checkTime(d.checked))}</p>
  <p class="source">Read in: ${escape(d.source)}</p>
  <p class="go"><a href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} →</a></p>
</article>`;
}

export function filterBar(filter) {
  return `<form class="filters" id="filters">
  <label>Search <input type="search" name="q" value="${escape(filter.q)}" placeholder="AirPods, Dyson, TV…"></label>
  <label>Category <select name="cat">${options(CATEGORIES, filter.cat, 'All categories')}</select></label>
  <label>Store <select name="store">${options(STORES, filter.store, 'All stores')}</select></label>
  <label>Discount <select name="min">
    <option value="0"${filter.min === 0 ? ' selected' : ''}>Any discount</option>
    <option value="25"${filter.min === 25 ? ' selected' : ''}>25% off or more</option>
    <option value="40"${filter.min === 40 ? ' selected' : ''}>40% off or more</option>
    <option value="50"${filter.min === 50 ? ' selected' : ''}>50% off or more</option>
  </select></label>
  <label>Sort <select name="sort">
    <option value="discount"${filter.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
    <option value="saving"${filter.sort === 'saving' ? ' selected' : ''}>Biggest saving</option>
    <option value="price"${filter.sort === 'price' ? ' selected' : ''}>Lowest price</option>
    <option value="price-desc"${filter.sort === 'price-desc' ? ' selected' : ''}>Highest price</option>
  </select></label>
</form>`;
}

export function statsBar(all) {
  const newLows = all.filter((d) => d.verdict === 'new-low').length;
  const best = Math.max(...all.map(percentOff));
  const totalSaved = all.reduce((sum, d) => sum + savings(d), 0);
  return `<p class="stats"><strong>${all.length} deals</strong> · ${newLows} new lows · up to ${best}% off · ${usd(Math.round(totalSaved))} in total savings if you bought one of each</p>`;
}

export function listPage(all, shown, filter) {
  const count =
    shown.length === all.length
      ? `Showing all ${all.length} deals, biggest discount first.`
      : `Showing ${shown.length} of ${all.length} deals.`;
  return `${statsBar(all)}
<h1>Black Friday deals, checked today</h1>
<p class="lede">Every price below was checked on Nov 27, 2026, in a source that names the store. The badge on each deal says whether it is really a deal — a new low, a strong cut, or just a fair one.</p>
${filterBar(filter)}
<p class="count">${escape(count)}</p>
<div class="grid">${shown.map(dealCard).join('') || '<p class="empty">No deal matches. Loosen a filter or clear the search.</p>'}</div>`;
}

export function dealPage(d, others) {
  const compare =
    others.length === 0
      ? ''
      : `<h2>Same product, other stores</h2>
<table class="compare">
<tr><th>Store</th><th>Price</th><th>Usual</th><th>Off</th><th></th></tr>
${others
  .map(
    (o) =>
      `<tr><td>${escape(o.store)}</td><td>${usd(o.price)}</td><td><s>${usd(o.was)}</s></td><td>${percentOff(o)}% off</td><td><a href="#/deal/${encodeURIComponent(o.id)}">See deal</a></td></tr>`,
  )
  .join('')}
</table>`;
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
<p class="verdict verdict-${escape(d.verdict)}" title="${escape(verdictHint(d))}">${escape(verdictLabel(d))}</p>
<h1>${escape(d.title)}</h1>
<p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
<p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
<p class="save">You save ${usd(savings(d))} on the usual price of ${usd(d.was)}.</p>
<h2>Is it really a deal?</h2>
<p>${escape(d.note)}</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Checked</dt><dd>${escape(checkTime(d.checked))}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p class="go"><a href="${escape(d.url)}" rel="noopener" target="_blank">View it at ${escape(d.store)} →</a></p>
${compare}
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
