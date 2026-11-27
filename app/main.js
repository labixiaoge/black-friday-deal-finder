// The deal finder: every deal and a page for each, on hash routes. The deals live
// in data.js, so the site needs no network to show them; each deal links out to
// its store. The list's filters live in the hash, so a filtered view is a link.
//
//   #/                              the list, biggest discount first
//   #/?q=airpods&cat=Audio&min=40   the list, searched and filtered
//   #/deal/<id>                     one deal, with the same product at other stores
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { deals } from './data.js';
import { applyFilter, readFilter, writeFilter } from './filters.js';
import { dealCard, dealPage, listPage, missingPage } from './views.js';

const app = document.getElementById('app');

function renderGrid(live) {
  const grid = app.querySelector('.grid');
  if (!grid) return;
  grid.innerHTML =
    live.map(dealCard).join('') ||
    '<p class="empty">No deal matches. Loosen a filter or clear the search.</p>';
}

function renderList(filter) {
  const shown = applyFilter(deals, filter);
  document.title = 'Black Friday deals, checked today | Deal Finder';
  app.innerHTML = listPage(deals, shown, filter);
  const form = app.querySelector('#filters');
  const search = form.querySelector('input[name="q"]');
  const count = app.querySelector('.count');
  // Typing searches live without moving focus: only the grid and the count change.
  search.addEventListener('input', () => {
    const live = applyFilter(deals, { ...filter, q: search.value });
    renderGrid(live);
    count.textContent =
      live.length === deals.length
        ? `Showing all ${deals.length} deals, biggest discount first.`
        : `Showing ${live.length} of ${deals.length} deals.`;
  });
  // A select change is a new view: write it into the hash so it can be shared.
  const pushFilter = () => {
    location.hash = writeFilter({
      q: search.value,
      cat: form.cat.value,
      store: form.store.value,
      min: Number(form.min.value),
      sort: form.sort.value,
    });
  };
  form.addEventListener('change', pushFilter);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    pushFilter();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Deal Finder`;
    app.innerHTML = found
      ? dealPage(
          found,
          deals.filter((d) => d.product === found.product && d.id !== found.id),
        )
      : missingPage();
  } else {
    renderList(readFilter(location.hash));
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
