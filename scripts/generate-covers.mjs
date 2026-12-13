// Generates 30 original SVG covers (one motif per book, one colour family per genre).
// Run with: npm run covers
import { readFileSync, writeFileSync } from 'node:fs';

const books = JSON.parse(readFileSync(new URL('../data/books.json', import.meta.url), 'utf8'));

const GOLD = '#e8cf9b';
const CREAM = '#fff0ce';

const backgrounds = {
  Classics: ['#314b3c', '#2f4a40', '#3b4d33', '#2d453f', '#364a36'],
  Romance: ['#753e47', '#7a3a4a', '#6c3a50', '#80404a', '#703846'],
  Fantasy: ['#303c58', '#2c3a5e', '#35345c', '#2a4058', '#3a3860'],
  Mystery: ['#654231', '#5d3b2f', '#6a4a34', '#58402f', '#62392f'],
  Psychology: ['#565039', '#4f5238', '#5a4f3a', '#4d5040', '#58503c'],
  'Self-Development': ['#3c544b', '#38504f', '#42554a', '#35504a', '#3e5648'],
};

const stars = (points) =>
  points
    .map(([x, y, r = 1.6]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" stroke="none"/>`)
    .join('');

const heartPath = (s = 1) =>
  `<path transform="scale(${s})" d="M0 14 C-26 -4 -14 -26 0 -12 C14 -26 26 -4 0 14Z"/>`;

const laurel = () => {
  let leaves = '';
  for (let i = 0; i < 8; i += 1) {
    const a = 176 - i * 15;
    leaves += `<ellipse rx="3.2" ry="8" transform="rotate(${a}) translate(0,-38) rotate(75)"/>`;
    leaves += `<ellipse rx="3.2" ry="8" transform="rotate(${-a}) translate(0,-38) rotate(-75)"/>`;
  }
  return leaves;
};

const emblems = {
  Classics: [
    () =>
      `${laurel()}<path d="M0 -4C-8 -10-20 -10-26 -6V16C-20 12-8 12 0 18C8 12 20 12 26 16V-6C20 -10 8 -10 0 -4Z"/><path d="M0 -4V18"/>`,
    () =>
      `${laurel()}<path d="M-14 24C-6 8 14 -6 24 -26C26 -4 8 14 -14 24Z"/><path d="M-14 24L-22 30M-8 18L12 -6"/>`,
    () =>
      `${laurel()}<circle cx="-12" cy="-12" r="9"/><path d="M-6 -6L20 20M12 12L18 6M17 17L23 11"/>`,
    () => {
      let rays = '';
      for (let i = 0; i < 9; i += 1) {
        const a = (-180 + i * 22.5) * (Math.PI / 180);
        rays += `<path d="M${(12 * Math.cos(a)).toFixed(1)} ${(12 * Math.sin(a) + 20).toFixed(1)}L${(40 * Math.cos(a)).toFixed(1)} ${(40 * Math.sin(a) + 20).toFixed(1)}"/>`;
      }
      return `${rays}<path d="M-12 20A12 12 0 0 1 12 20M-26 20A26 26 0 0 1 26 20M-40 20H40"/>`;
    },
    () =>
      `${laurel()}<path d="M-16 26V-6A16 16 0 0 1 16 -6V26Z"/><circle cy="2" r="4"/><path d="M0 6V15M-24 26H24"/>`,
  ],
  Romance: [
    () => `${heartPath(1.5)}${heartPath(0.9)}`,
    () => `<circle cx="-14" r="22"/><circle cx="14" r="22"/><circle cx="-14" r="16" stroke-dasharray="2 4"/><circle cx="14" r="16" stroke-dasharray="2 4"/>`,
    () =>
      `<path d="M-6 -34H6M-4 -34V-10L-24 24Q-27 32 -18 32H18Q27 32 24 24L4 -10V-34"/><path d="M-14 22C-20 18-17 12-12 14C-8 11-4 16-10 22Z" fill="${GOLD}" stroke="none"/>`,
    () => {
      let petals = '';
      for (let i = 0; i < 8; i += 1)
        petals += `<ellipse cy="-20" rx="9" ry="18" transform="rotate(${i * 45})"/>`;
      return `${petals}<circle r="6"/>`;
    },
    () =>
      `<rect x="-30" y="-8" width="60" height="38" rx="2"/><path d="M-30 -8L-22 -30H-6L-14 -8M-2 -8L6 -30H22L14 -8M18 -8L26 -30H30V-8"/><g transform="translate(0,12)">${heartPath(0.7)}</g>`,
  ],
  Fantasy: [
    () =>
      `${stars([[-30, -34], [26, -38], [34, -14], [-20, -20, 1.2]])}<path d="M-44 30Q0 -30 44 30Z"/><circle cy="14" r="13"/><circle cx="4" cy="14" r="1.6" fill="${GOLD}"/>`,
    () =>
      `${stars([[-30, -34], [2, -42], [32, -30], [-14, -22, 1.2], [20, -16, 1.2]])}<path d="M-36 32V4H-26V-12L-21 -22L-16 -12V4H-6V-24L0 -38L6 -24V4H16V-8L21 -18L26 -8V4H36V32Z"/>`,
    () =>
      `<path d="M-36 14C-30 -18-4 -34 34 -30C22 -24 20 -16 26 -8C16 -12 10 -8 10 2C4 -2-4 2-6 12C-14 6-26 8-36 14Z"/><path d="M-6 12L-20 26M10 2L2 22M26 -8L24 18"/>`,
    () =>
      `<path d="M-30 20L-34 -10L-16 4L0 -20L16 4L34 -10L30 20Z"/><path d="M-30 28H30"/>${stars([[-34, -14, 2.4], [0, -24, 2.4], [34, -14, 2.4]])}`,
    () =>
      `${stars([[-30, -34], [30, -34], [0, -42, 1.2]])}<path d="M-34 10L0 -26L34 10Z"/><path d="M-34 10A8.5 8.5 0 0 0 -17 10A8.5 8.5 0 0 0 0 10A8.5 8.5 0 0 0 17 10A8.5 8.5 0 0 0 34 10"/><path d="M0 -26V-38L10 -34L0 -30M-26 34H26"/>`,
  ],
  Mystery: [
    () =>
      `<rect x="-26" y="-26" width="52" height="42" rx="12"/><rect x="-18" y="-16" width="14" height="14" rx="2"/><rect x="4" y="-16" width="14" height="14" rx="2"/><circle cy="8" r="3"/><path d="M-34 24H34M-34 32H34"/>`,
    () =>
      `<circle r="28"/><circle cx="-10" cy="-7" r="2.4" fill="${GOLD}"/><circle cx="10" cy="-7" r="2.4" fill="${GOLD}"/><path d="M-12 11H12" stroke-dasharray="3 3"/>`,
    () => {
      let pawns = '';
      for (let i = 0; i < 10; i += 1)
        pawns += `<g transform="rotate(${i * 36}) translate(0,-32)"><circle cy="-4" r="3"/><path d="M-4 6Q0 -2 4 6Z"/></g>`;
      return `${pawns}<path d="M-16 6Q0 -6 16 6Z"/>`;
    },
    () =>
      `<rect x="-30" y="-34" width="60" height="68" rx="2"/><path d="M-30 34L-4 -34M30 34L4 -34M-24 20H24M-16 2H16M-10 -14H10"/>`,
    () =>
      `<path d="M-20 34V-8A20 20 0 0 1 20 -8V34Z"/><circle cy="0" r="5"/><path d="M0 5V16M-30 34H30"/>`,
  ],
  Psychology: [
    () =>
      `<circle cx="-14" r="24"/><circle cx="14" r="24"/><path d="M-12 -10L-20 4H-12L-16 16" /><path d="M14 0V-10M14 0L22 4"/>`,
    () =>
      `<g transform="translate(0,8)">${heartPath(1.3)}</g><path d="M0 -12V-30M0 -22C-8 -26-12 -22-12 -16C-6 -16 0 -18 0 -22ZM0 -26C8 -30 12 -26 12 -20C6 -20 0 -22 0 -26Z"/>`,
    () => {
      let rays = '';
      for (let i = 0; i < 12; i += 1)
        rays += `<path d="M0 -34V-42" transform="rotate(${i * 30})"/>`;
      return `${rays}<circle r="28"/><g transform="translate(0,4)">${heartPath(0.9)}</g>`;
    },
    () => {
      let rays = '';
      for (let i = 0; i < 7; i += 1) {
        const a = (-180 + i * 30) * (Math.PI / 180);
        rays += `<path d="M${(20 * Math.cos(a)).toFixed(1)} ${(20 * Math.sin(a)).toFixed(1)}L${(32 * Math.cos(a)).toFixed(1)} ${(32 * Math.sin(a)).toFixed(1)}"/>`;
      }
      return `${rays}<path d="M-20 0A20 20 0 0 1 20 0"/><path d="M-40 0H40M-8 34L-2 4M8 34L2 4"/>`;
    },
    () =>
      `<circle cx="-18" cy="-6" r="14"/><circle cx="18" cy="-6" r="14"/><path d="M-18 8C-18 30 18 30 18 8" stroke-dasharray="3 3"/><path d="M-4 -6H4"/>`,
  ],
  'Self-Development': [
    () =>
      `<circle r="4" fill="${GOLD}"/><ellipse rx="36" ry="13"/><ellipse rx="36" ry="13" transform="rotate(60)"/><ellipse rx="36" ry="13" transform="rotate(120)"/>${stars([[36, 0, 2.6], [-18, 31, 2.6], [-18, -31, 2.6]])}`,
    () =>
      `<circle r="38"/><circle r="26"/><circle r="14"/><circle r="3" fill="${GOLD}"/><path d="M0 -46V-30M0 46V30M-46 0H-30M46 0H30"/>`,
    () =>
      `<circle cx="22" cy="-24" r="8"/><path d="M-42 32L-14 -14L0 8L14 -8L42 32Z"/><path d="M-20 -4L-14 -14L-8 -4"/>`,
    () => {
      let bars = '';
      for (let i = 0; i < 7; i += 1)
        bars += `<rect x="${-35 + i * 10}" y="${32 - (10 + i * 6)}" width="7" height="${10 + i * 6}"/>`;
      return bars;
    },
    () => {
      let lines = '';
      for (let i = -4; i <= 4; i += 1)
        if (i !== 0) lines += `<path d="M-40 ${i * 8}H40" opacity=".3"/>`;
      return `${lines}<path d="M-40 0H40" stroke-width="2.4"/><circle r="12" fill="${CREAM}" stroke="none"/>`;
    },
  ],
};

const escapeXml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(title, limit = 13) {
  const lines = [];
  let line = '';
  for (const word of title.toUpperCase().split(' ')) {
    if (line && `${line} ${word}`.length > limit) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  lines.push(line);
  return lines;
}

function cover(book, index) {
  const number = String(book.id).padStart(2, '0');
  const bg = backgrounds[book.category][index];
  const lines = wrap(book.title);
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(24, Math.floor(170 / (longest * 0.74)));
  const lineHeight = size * 1.28;
  const title = lines
    .map((l, i) => `<text x="120" y="${(98 + i * lineHeight).toFixed(1)}" font-size="${size}" text-anchor="middle">${escapeXml(l)}</text>`)
    .join('');
  const author = book.author.toUpperCase();
  const authorSize = author.length > 22 ? 8.5 : 10;
  const emblem = emblems[book.category][index]();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="360" viewBox="0 0 240 360" role="img" aria-label="Illustrated cover of ${escapeXml(book.title)}"><defs><pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6 M-3 3L3 9" stroke="#fff" stroke-opacity=".045"/></pattern><linearGradient id="spine"><stop stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="240" height="360" rx="3" fill="${bg}"/><rect width="240" height="360" fill="url(#grain)"/><rect width="17" height="360" fill="url(#spine)"/><g stroke="${GOLD}" fill="none" stroke-width="1"><rect x="19" y="13" width="207" height="334" rx="5"/><rect x="25" y="19" width="195" height="322"/><path d="M35 70H205 M35 304H205"/></g><g stroke="${GOLD}" fill="none" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(120,248) scale(1.35)">${emblem}</g><g fill="${CREAM}" font-family="Georgia,serif"><text x="120" y="53" text-anchor="middle" font-size="10" letter-spacing="3">BIBLIORA • ${number}</text>${title}<text x="120" y="326" font-size="${authorSize}" letter-spacing="1" text-anchor="middle">${escapeXml(author)}</text></g></svg>\n`;
}

books.forEach((book) => {
  const index = (Number(book.id) - 1) % 5;
  const file = new URL(`../public/covers/book-${String(book.id).padStart(2, '0')}.svg`, import.meta.url);
  writeFileSync(file, cover(book, index));
});
console.log(`Generated ${books.length} covers.`);
