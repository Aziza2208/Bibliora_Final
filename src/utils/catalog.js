export const genres = [
  'Classics',
  'Romance',
  'Fantasy',
  'Mystery',
  'Psychology',
  'Self-Development',
];
export const sortOptions = [
  'default',
  'year-new',
  'price-low',
  'price-high',
  'title-az',
  'title-za',
];

export function filterBooks(books, genre = 'All Books', search = '', sort = 'default') {
  const term = search.trim().toLowerCase();
  const result = books.filter(
    (b) =>
      (genre === 'All Books' || b.category === genre) &&
      `${b.title} ${b.author}`.toLowerCase().includes(term)
  );
  if (sort === 'year-new') result.sort((a, b) => Number(b.year) - Number(a.year));
  if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
  if (sort === 'title-az') result.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'title-za') result.sort((a, b) => b.title.localeCompare(a.title));
  return result;
}
export const money = (n) => new Intl.NumberFormat('en-US').format(n) + ' ₸';
export const total = (cart) => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
export function validateCheckout(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email.';
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter at least 10 digits.';
  if (v.city.trim().length < 2) e.city = 'Enter a city.';
  if (v.address.trim().length < 5) e.address = 'Enter a full delivery address.';
  return e;
}
export const orderSteps = ['Processing', 'Shipped', 'Delivered'];

// Two hours of packing, followed by eight hours in transit.
export const PACKING_MS = 2 * 60 * 60 * 1000;
export const DELIVERY_MS = 10 * 60 * 60 * 1000;
export function deliveryProgress(date, now = Date.now()) {
  const placed = new Date(date).getTime();
  const elapsed = Math.max(0, now - placed);
  const status = elapsed >= DELIVERY_MS ? 2 : elapsed >= PACKING_MS ? 1 : 0;
  const history = orderSteps.slice(0, status + 1).map((label, i) => ({
    status: label,
    date: new Date(placed + [0, PACKING_MS, DELIVERY_MS][i]).toISOString(),
  }));
  return {
    status,
    history,
    estimated: placed + DELIVERY_MS,
    remaining: Math.max(0, (status === 0 ? placed + PACKING_MS : placed + DELIVERY_MS) - now),
  };
}
export function remainingTime(ms) {
  const minutes = Math.ceil(ms / 60000);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
