# Bibliora — Online Bookstore

**Every page tells a story.** Bibliora is a React single-page application for readers who want to find their next book by genre, title, author or price, save favourites, order books and follow the delivery. It is a student project for SFT6311 Front-end Development: prices, sales, accounts and delivery are simulated and no real payments are taken.

![Home page](docs/screenshots/home.jpg)

| Catalog filtered by genre | Book details | Order tracking |
|---|---|---|
| ![Catalog](docs/screenshots/catalog-fantasy.jpg) | ![Details](docs/screenshots/book-details.jpg) | ![Tracking](docs/screenshots/tracking.jpg) |
| **Back cover** | **Dark theme** | **Mobile, 360 px** |
| ![Back cover](docs/screenshots/back-cover.jpg) | ![Dark theme](docs/screenshots/home-dark.jpg) | ![Mobile](docs/screenshots/home-mobile-360.jpg) |

## Team

| Student | Requirements | Main files |
|---|---|---|
| Zhuman Aziza (ID 41117) | F1 components, F2 useState, F5 routing, F9 performance, F10 compound component, F11 responsive layout | `App.jsx`, `components/` (Header, Hero, GenreShelf, Catalog, BookCard, SearchBar, Filters, Toast, Breadcrumbs, CoverViewer), `pages/` Home, Books, BookDetails, Favorites, NotFound, `styles.css` |
| Sarsenbai Ainur (ID 40434) | F3 useEffect, F4 Context, F6 forms, F7 REST API, F8 custom hooks, F12 accessibility | `context/`, `hooks/`, `services/api.js`, `server/`, `pages/` Cart, Checkout, Auth, Account, OrderTracking, `utils/` |

Tests: each student wrote and maintains the tests for their own parts. Documentation: Aziza — README and presentation; Ainur — report.

- **Repository:** https://github.com/Aziza2208/Bibliora_Final
- **Pull requests:** [#1 Add newest-first sort](https://github.com/Aziza2208/Bibliora_Final/pull/1), [#2 Show publication year on book cards](https://github.com/Aziza2208/Bibliora_Final/pull/2), [#3 Add tests for custom hooks](https://github.com/Aziza2208/Bibliora_Final/pull/3)
- **Live demo:** _added after deployment_

## Documents

- [Project report (PDF)](docs/Bibliora_Report.pdf)
- [Defense presentation (PDF)](docs/Bibliora_Presentation.pdf)

## Run locally

Requires **Node.js 22.12+** and npm.

```bash
npm install
npm run dev        # development server, usually http://localhost:5173
```

Production run (builds the app and starts a small Node server that serves the SPA and the REST API):

```bash
npm start          # http://localhost:5173, or PORT=5174 npm start
```

Other commands:

```bash
npm test           # all automated tests (Vitest + React Testing Library)
npm run lint       # ESLint
npm run format     # Prettier
npm run covers     # regenerate the 30 local SVG covers
node server/smoke.mjs   # quick check of the mock REST server without npm packages
```

No API keys or external database are needed. Because `/api` is served by Node, deploy to a host that runs `npm start` (Render, Railway), not to a static-only host.

## Routes

| Path | Page |
|---|---|
| `/` | Home: hero, genre bookcase, sale banner, first 10 books |
| `/books` | Full catalog (search, genre, sort, sale) |
| `/books/:id` | Book details: front/back cover, facts, related books |
| `/favorites` | Saved books |
| `/cart` | Bag with quantities and totals |
| `/checkout` | Validated delivery form (requires sign-in) |
| `/tracking` | Order status, timeline and history |
| `/login`, `/register` | Local demo account |
| `/account` | Profile and personal orders |
| `*` | 404 page |

Catalog filters are kept in the URL, so links can be shared: `/books?genre=Fantasy&sort=price-low`, `/?sale=1`.

## REST API (mock server)

`server/api.js` reads `data/books.json` on every request. React never imports the JSON directly; it uses `fetch` through the `useFetch` hook. The same middleware runs inside Vite (`npm run dev`) and the Node server (`npm start`).

- `GET /api/books` — 30 books, five per genre
- `GET /api/books/:id` — one book, `404` if unknown
- Other methods return `405`; server errors return `500`

Every request has loading, error (with "Try again") and empty states in the UI.

## How the requirements are met

| | Where |
|---|---|
| **F1** Components | `src/components`: Header, Footer, Hero, ReadingBenefits, GenreShelf (bookcase), SalePromotion, Catalog, BookCard, BookCover, CoverViewer, Breadcrumbs, SearchBar, Filters, Toast, States, Icon, Ornament, Barcode |
| **F2** useState | Search text, "show all", form values, cover side, order lookup; favourites add/remove |
| **F3** useEffect | Data loading with `AbortController` cleanup (`useFetch`), debounce timer (`useDebounce`), toast timer, tracking clock (`setInterval` + `clearInterval`), theme on `<html>` |
| **F4** Context | `StoreProvider`: theme, account session, favourites, bag, orders, toast; shared by all pages |
| **F5** Routing | 10 routes + 404 in `App.jsx`, navigation menu in `Header` |
| **F6** Forms | Checkout and Sign in / Register: controlled inputs, inline errors after blur, submit disabled while invalid, success state |
| **F7** REST | `server/api.js` + `services/api.js` + `useFetch`; loading / error / empty states |
| **F8** Custom hooks | `useFetch` (Catalog, BookDetails ×2), `useLocalStorage` (7 stores), `useDebounce` (Catalog) |
| **F9** Performance | see below |
| **F10** Advanced pattern | Compound component `GenreShelf` + `GenreShelf.Book`: the bookcase owns the layout and decoration, `Catalog` owns the selected genre and composes one spine per genre as children |
| **F11** Responsive | Breakpoints at 1050, 768 and 520 px; checked at 360, 768 and 1280 px without horizontal scroll |
| **F12** Accessibility | Landmarks, skip link, labels, `aria-pressed` on toggles, `aria-current` in breadcrumbs, live regions, visible focus, alt text, reduced motion; Lighthouse Accessibility 100 |

### Performance optimisations (F9)

1. **`React.lazy` + `Suspense`** — every page except Home is a separate chunk, so the first load is smaller.
2. **`useMemo` + `React.memo`** — filtering and sorting run only when data, genre, search or sort change; `BookCard` is memoised and receives stable `useCallback` handlers, and the Context value itself is memoised so cards do not re-render on unrelated changes.
3. **Debounced search** — `useDebounce` waits 300 ms after typing before filtering; the timer is cleared on every key press.
4. Home shows 10 books first and lazy-loads cover images (`loading="lazy"`).

### State: what lives where

- **Context (`StoreProvider`)**: things several pages need — theme, signed-in reader, favourites, bag, orders, toast. Persisted with `useLocalStorage`, except the toast.
- **URL (`useSearchParams`)**: catalog genre, sort and sale filter — shareable and survive reload.
- **Local `useState`**: values only one component uses — search text, form fields, touched fields, cover side.
- **Server state**: `useFetch` keeps `data / loading / error` per request.

## Tests

29 tests, all run with `npm test`:

- **14 unit** — filtering, sorting (price, newest first), checkout validation, totals, delivery stages at exactly 2 h and 10 h, account validation, salted password hash, `useLocalStorage` and `useDebounce` hooks
- **7 component** — genre shelf, book card (with year), empty / loading / error states, breadcrumbs, catalog opened from a URL filter
- **8 user interaction** — clicking a genre and searching, favourite + add to bag, checkout validation and order, front/back cover, "Show all" moves focus, toast with "View bag", wrong vs. correct password

## Accessibility and browser check (13 Dec 2026)

Production build (`npm start`) in Google Chrome 158, Lighthouse 13.8, axe-core 4.14:

- **Lighthouse Accessibility 100** (desktop and mobile) on all 10 pages: `/`, `/books`, `/books/12`, `/favorites`, `/cart`, `/checkout`, `/tracking`, `/login`, `/register` and the 404 page. Best practices 100; performance 87–100.
- **Re-checked by Aziza on 14 Dec 2026** in Chrome DevTools (Lighthouse, Desktop, Accessibility): 100 on `/`, `/books` and `/books/7`.
- **axe-core: 0 violations** in 9 signed-in states Lighthouse cannot reach (full bag, checkout form with an error, order tracking, account, favourites, back cover with toast, dark theme).
- **Keyboard only**: skip link → genre spine → Add → bag → create account → delivery form (payment chosen with arrow keys) → place order → tracking → theme switch with Space. Focus ring visible on all 52 focus stops.
- **Keyboard re-check by Aziza on 14 Dec 2026** (Tab, Enter, Space, arrow keys, no mouse): skip link, menu, genre shelf, add to bag, bag, checkout and theme switch all work, and the focus ring stays visible.
- **Widths 360 / 768 / 1280 px**: no horizontal scroll on any of the 11 routes.
- **Console**: no errors during the full walkthrough.

## Known limitations

- Accounts live only in this browser (salted SHA-256 in localStorage). This is not real authentication — use fictional data.
- Delivery status is calculated from the device clock (2 h processing, 8 h shipping).
- Covers are the shop's own illustrations. Open Library edition photos are optional (`USE_EDITION_PHOTOS` in `src/config.js`): the service is slow and does not have every edition, so when enabled a photo replaces the illustration only after it has fully loaded.
- Prices and the 40% sale are demo values. Bags saved by older versions may keep old prices.

## Libraries, APIs and credits

- React 19, React DOM, React Router 7, Vite, Vitest, React Testing Library, user-event, jsdom, ESLint, Prettier — see `package.json`.
- **Open Library**: edition links and ISBNs point to openlibrary.org; optional edition photos from the Covers API (off by default).
- **Local covers**: 30 original SVG illustrations generated by `scripts/generate-covers.mjs`; not copies of published covers.
- **Book descriptions and back-cover texts**: original summaries written for this project.
- **Hero and sale images**: crops of an AI-generated concept image (`docs/approved-concept.jpg`).
- **Genre bookcase**: drawn with CSS and inline SVG for this project (spines, emblems, plant, book stack).
- **Ornament pattern** (`public/images/ornament.jpg`): taken from Pinterest; the original author and licence are not known. Used here only for this university project, not for commercial use.
- **Icons**: simple inline SVG drawn for this project.
- **AI assistance**: ChatGPT and Claude helped with architecture, code, covers, tests and documentation. Every part has been reviewed by the team, and each student can explain their own code.
