import { readFile } from 'node:fs/promises';
const file = new URL('../data/books.json', import.meta.url);
export async function api(req, res, next) {
  const url = new URL(req.url, 'http://localhost');
  if (!url.pathname.startsWith('/api/')) return next();
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const send = (status, data) => {
    res.statusCode = status;
    res.end(JSON.stringify(data));
  };
  if (req.method !== 'GET') return send(405, { error: 'Method not allowed' });
  try {
    const books = JSON.parse(await readFile(file, 'utf8'));
    if (url.pathname === '/api/books') return send(200, books);
    const match = url.pathname.match(/^\/api\/books\/([^/]+)$/);
    if (match) {
      const book = books.find((b) => b.id === match[1]);
      return book ? send(200, book) : send(404, { error: 'Book not found' });
    }
    return send(404, { error: 'Endpoint not found' });
  } catch {
    return send(500, { error: 'Catalog unavailable' });
  }
}
