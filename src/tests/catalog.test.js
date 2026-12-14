import { describe, it, expect } from 'vitest';
import {
  filterBooks,
  validateCheckout,
  total,
  deliveryProgress,
  PACKING_MS,
  DELIVERY_MS,
} from '../utils/catalog.js';
const items = [
  {
    id: '1',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Classics',
    price: 4500,
  },
  { id: '2', title: 'The Hobbit', author: 'Tolkien', category: 'Fantasy', price: 6500 },
];
describe('catalog utilities', () => {
  it('filters by genre and case-insensitive author', () =>
    expect(filterBooks(items, 'Classics', 'AUSTEN').map((b) => b.id)).toEqual(['1']));
  it('sorts prices without mutating source', () => {
    expect(filterBooks(items, 'All Books', '', 'price-high').map((b) => b.id)).toEqual(['2', '1']);
    expect(items[0].id).toBe('1');
  });
  it('sorts newest books first', () => {
    const dated = [
      { ...items[0], year: '1813' },
      { ...items[1], year: '1937' },
    ];
    expect(filterBooks(dated, 'All Books', '', 'year-new').map((b) => b.id)).toEqual(['2', '1']);
  });
  it('validates all required checkout fields', () => {
    expect(
      Object.keys(validateCheckout({ name: '', email: 'bad', phone: '1', city: '', address: '' }))
    ).toHaveLength(5);
    expect(
      validateCheckout({
        name: 'Demo Reader',
        email: 'demo@example.com',
        phone: '77001234567',
        city: 'Almaty',
        address: 'Demo Street 1',
      })
    ).toEqual({});
  });
  it('calculates quantity-adjusted totals', () =>
    expect(
      total([
        { price: 4500, quantity: 2 },
        { price: 6500, quantity: 1 },
      ])
    ).toBe(15500));
});

it('switches delivery stages exactly at 2 and 10 hours', () => {
  const date = '2026-12-13T05:00:00Z';
  const start = Date.parse(date);
  expect(deliveryProgress(date, start + PACKING_MS - 1).status).toBe(0);
  expect(deliveryProgress(date, start + PACKING_MS).status).toBe(1);
  expect(deliveryProgress(date, start + DELIVERY_MS - 1).status).toBe(1);
  expect(deliveryProgress(date, start + DELIVERY_MS).status).toBe(2);
  expect(deliveryProgress(date, start + DELIVERY_MS).history).toHaveLength(3);
});
