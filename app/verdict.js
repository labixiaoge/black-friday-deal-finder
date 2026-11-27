// Verdict math and labels: everything a deal card or a deal page shows about the
// price, kept in one place so the card and the page can never disagree.

export const VERDICTS = {
  'new-low': { label: 'New low', hint: 'Lowest price ever reported' },
  strong: { label: 'Strong deal', hint: 'A deep cut on a real usual price' },
  fair: { label: 'Fair deal', hint: 'A real cut, but a small one' },
};

// Whole dollars off, rounded to cents for cents prices.
export function savings(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// Discount as a whole percent, rounded: the number the card and the page show.
export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function verdictLabel(deal) {
  return VERDICTS[deal.verdict]?.label ?? 'Deal';
}

export function verdictHint(deal) {
  return VERDICTS[deal.verdict]?.hint ?? '';
}

// "$1,049" for whole dollars, "$229.99" where cents matter.
export function usd(n) {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

// "Nov 27, 2026, 7:00 AM UTC" — one format everywhere a check time appears.
export function checkTime(iso) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  }) + ' UTC';
}
