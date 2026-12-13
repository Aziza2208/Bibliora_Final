import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import useFetch from '../hooks/useFetch.js';
import useDebounce from '../hooks/useDebounce.js';
import { filterBooks, genres, sortOptions } from '../utils/catalog.js';
import Ornament from './Ornament.jsx';
import GenreShelf from './GenreShelf.jsx';
import SalePromotion from './SalePromotion.jsx';
import SearchBar from './SearchBar.jsx';
import Filters from './Filters.jsx';
import BookCard from './BookCard.jsx';
import { Loader, ErrorMessage, EmptyState } from './States.jsx';

function scrollToCatalog() {
  // Native browser scrolling; CSS controls smooth/reduced-motion behaviour.
  document.getElementById('catalog')?.scrollIntoView?.({ block: 'start' });
}

/**
 * Genre shelf + search + sort + book grid.
 * Genre, sort and the sale filter live in the URL (shareable, survive reload);
 * the search text is local state because it changes on every key press.
 * `limit` shortens the unfiltered list (used on Home).
 */
export default function Catalog({ showPromotion = false, limit }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const genreParam = searchParams.get('genre');
  const sortParam = searchParams.get('sort');
  const genre = genres.includes(genreParam) ? genreParam : 'All Books';
  const sort = sortOptions.includes(sortParam) ? sortParam : 'default';
  const sale = searchParams.get('sale') === '1';

  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(false);
  const query = useDebounce(search);
  const { data, loading, error, retry } = useFetch('/api/books');
  const { favorites, toggleFavorite, addToCart } = useStore();

  // Clearing search shows the new genre immediately, without waiting for debounce.
  const activeQuery = search === '' ? '' : query;
  const matches = useMemo(
    () =>
      filterBooks(data || [], genre, activeQuery, sort).filter((book) => !sale || book.oldPrice),
    [data, genre, activeQuery, sort, sale]
  );
  const isFiltered = genre !== 'All Books' || sale || activeQuery !== '';
  const shown = limit && !expanded && !isFiltered ? matches.slice(0, limit) : matches;
  const saved = useMemo(() => new Set(favorites.map((b) => b.id)), [favorites]);

  const updateParams = useCallback(
    (changes) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          Object.entries(changes).forEach(([key, value]) =>
            value ? next.set(key, value) : next.delete(key)
          );
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const choose = useCallback(
    (name) => {
      updateParams({ genre: name === 'All Books' ? '' : name, sale: '' });
      if (name === 'All Books') setExpanded(true);
      setSearch('');
      scrollToCatalog();
    },
    [updateParams]
  );
  const changeSort = useCallback(
    (value) => updateParams({ sort: value === 'default' ? '' : value }),
    [updateParams]
  );
  const shopSale = () => {
    updateParams({ genre: '', sort: '', sale: '1' });
    setSearch('');
    scrollToCatalog();
  };
  const reset = () => {
    updateParams({ genre: '', sort: '', sale: '' });
    setSearch('');
  };

  // "Show all" removes its own button, so move keyboard focus to the first newly shown book.
  const gridRef = useRef(null);
  const focusIndex = useRef(null);
  useEffect(() => {
    if (focusIndex.current === null) return;
    gridRef.current?.querySelectorAll('.book-info h3 a')[focusIndex.current]?.focus();
    focusIndex.current = null;
  }, [shown.length]);
  const showAll = () => {
    focusIndex.current = shown.length;
    setExpanded(true);
  };

  const heading = sale ? 'Sale Books' : genre;
  const count = loading
    ? 'Loading…'
    : error
      ? 'Unavailable'
      : shown.length < matches.length
        ? `Showing ${shown.length} of ${matches.length} books`
        : `${matches.length} books`;

  return (
    <>
      <GenreShelf selectedGenre={sale ? 'Sale Books' : genre} onGenreChange={choose}>
        {genres.map((name) => (
          <GenreShelf.Book
            key={name}
            name={name}
            active={!sale && genre === name}
            onSelect={choose}
          />
        ))}
      </GenreShelf>
      <Ornament />
      {showPromotion && (
        <>
          <SalePromotion onShop={shopSale} />
          <Ornament />
        </>
      )}
      <section className="catalog page-width" id="catalog" aria-labelledby="catalog-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DISCOVER YOUR NEXT STORY</span>
            <h2 id="catalog-heading">{heading}</h2>
          </div>
          <p aria-live="polite">{count}</p>
        </div>
        <div className="catalog-controls">
          <SearchBar search={search} onSearchChange={setSearch} />
          <Filters sort={sort} onSortChange={changeSort} />
        </div>
        {sale && (
          <button type="button" className="text-btn" onClick={reset}>
            Clear sale filter
          </button>
        )}
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} onRetry={retry} />
        ) : shown.length ? (
          <>
            <div className="books-grid" ref={gridRef}>
              {shown.map((b) => (
                <BookCard
                  key={b.id}
                  book={b}
                  isFavorite={saved.has(b.id)}
                  onFavorite={toggleFavorite}
                  onAdd={addToCart}
                />
              ))}
            </div>
            {shown.length < matches.length && (
              <div className="show-all">
                <button type="button" className="button outline" onClick={showAll}>
                  Show all {matches.length} books
                </button>
              </div>
            )}
          </>
        ) : (
          <EmptyState>
            <button className="button" onClick={reset}>
              Reset filters
            </button>
          </EmptyState>
        )}
      </section>
    </>
  );
}
