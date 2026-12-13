import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFile, access } from 'node:fs/promises';
import { api } from './api.js';
import {
  filterBooks,
  validateCheckout,
  total,
  genres,
  deliveryProgress,
  PACKING_MS,
  DELIVERY_MS,
} from '../src/utils/catalog.js';
const s = createServer((req, res) =>
  api(req, res, () => {
    res.writeHead(404);
    res.end();
  })
);
s.listen(0, '127.0.0.1');
await once(s, 'listening');
const url = `http://127.0.0.1:${s.address().port}`;
try {
  const response = await fetch(url + '/api/books');
  assert.equal(response.status, 200);
  const books = await response.json();
  assert.equal(books.length, 30);
  for (const genre of genres) assert.equal(filterBooks(books, genre).length, 5);
  for (const b of books) await access(new URL('../public' + b.cover, import.meta.url));
  assert.equal(new Set(books.map((b) => b.id)).size, 30);
  const offers = books.filter((b) => b.oldPrice);
  assert.equal(offers.length, 3);
  assert.ok(offers.every((b) => b.price === Math.round(b.oldPrice * 0.6)));
  for (const image of ['banner.jpg', 'ornament.jpg', 'reading-offer.jpg'])
    await access(new URL('../public/images/' + image, import.meta.url));
  assert.equal((await fetch(url + '/api/books/1')).status, 200);
  assert.equal((await fetch(url + '/api/books/999')).status, 404);
  assert.equal((await fetch(url + '/api/books', { method: 'POST' })).status, 405);
  assert.equal(filterBooks(books, 'All Books', 'austen').length, 1);
  assert.equal(filterBooks(books, 'All Books', '', 'price-low')[0].price, 3900);
  assert.equal(total([{ price: 4500, quantity: 2 }]), 9000);
  assert.equal(
    Object.keys(validateCheckout({ name: '', email: '', phone: '', city: '', address: '' })).length,
    5
  );
  assert.ok((await readFile(new URL('../public/images/banner.jpg', import.meta.url))).length > 0);
  const date = '2026-12-13T05:00:00Z';
  const start = Date.parse(date);
  assert.equal(deliveryProgress(date, start + PACKING_MS - 1).status, 0);
  assert.equal(deliveryProgress(date, start + PACKING_MS).status, 1);
  assert.equal(deliveryProgress(date, start + DELIVERY_MS - 1).status, 1);
  assert.equal(deliveryProgress(date, start + DELIVERY_MS).status, 2);
  assert.equal(deliveryProgress(date, start + DELIVERY_MS).history.length, 3);
  assert.ok(books.every((b) => b.description.length > 100 && b.coverUrl && b.isbn));
  console.log(
    'PASS: REST endpoints, 30 unique books, six genres, local covers, banner, search, sorting, totals, validation, expanded metadata, three 40% offers, design assets and 2h/10h delivery boundaries.'
  );
} finally {
  s.close();
}
