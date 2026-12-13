import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { useStore } from '../context/Store.js';
import { money } from '../utils/catalog.js';
import { USE_EDITION_PHOTOS } from '../config.js';
import { Loader, ErrorMessage, EmptyState } from '../components/States.jsx';
import Icon from '../components/Icon.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import CoverViewer from '../components/CoverViewer.jsx';
import BookCard from '../components/BookCard.jsx';

const RELATED_COUNT = 4;

export default function BookDetails() {
  const { id } = useParams();
  const { data: book, loading, error, retry } = useFetch(`/api/books/${encodeURIComponent(id)}`);
  // Second use of useFetch: the whole list, for "More in this genre".
  const { data: allBooks } = useFetch('/api/books');
  const { favorites, toggleFavorite, addToCart } = useStore();

  const savedIds = useMemo(() => new Set(favorites.map((b) => b.id)), [favorites]);
  const related = useMemo(
    () =>
      book && allBooks
        ? allBooks
            .filter((b) => b.category === book.category && b.id !== book.id)
            .slice(0, RELATED_COUNT)
        : [],
    [book, allBooks]
  );

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;
  if (!book) return <EmptyState title="Book unavailable" />;

  const saved = savedIds.has(book.id);
  return (
    <section className="page-width detail">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: book.category, to: `/books?genre=${encodeURIComponent(book.category)}` },
          { label: book.title },
        ]}
      />
      <div className="detail-grid">
        <div className="detail-art">
          <CoverViewer key={book.id} book={book} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">
            {book.category} · {book.year}
          </span>
          <h1>{book.title}</h1>
          <p className="author">{book.author}</p>
          <h2 className="detail-subheading">About the book</h2>
          <p>{book.description}</p>
          <h2 className="detail-subheading">Why read it?</h2>
          <p>{book.whyRead}</p>
          <dl className="book-facts">
            <div>
              <dt>Genre</dt>
              <dd>{book.category}</dd>
            </div>
            <div>
              <dt>First published</dt>
              <dd>{book.year}</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>{book.language}</dd>
            </div>
            <div>
              <dt>Edition ISBN</dt>
              <dd>{book.isbn}</dd>
            </div>
          </dl>
          {book.editionUrl && (
            <a className="back" href={book.editionUrl} target="_blank" rel="noreferrer">
              View edition information ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <div className="detail-price">
            {book.oldPrice && <del>{money(book.oldPrice)}</del>}
            <strong>{money(book.price)}</strong>
          </div>
          <div className="action-row">
            <button className="button" onClick={() => addToCart(book)}>
              Add to bag <Icon name="bag" />
            </button>
            <button
              className="button outline"
              aria-pressed={saved}
              onClick={() => toggleFavorite(book)}
            >
              <Icon name="heart" />
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
          <p className="fine">
            {USE_EDITION_PHOTOS ? 'Edition photo from Open Library' : 'Illustrated cover'} ·
            Descriptions are original summaries · Prices are for demonstration only.
          </p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="related" aria-labelledby="related-title">
          <span className="eyebrow">YOU MAY ALSO LIKE</span>
          <h2 id="related-title">More in {book.category}.</h2>
          <div className="books-grid related-grid">
            {related.map((item) => (
              <BookCard
                key={item.id}
                book={item}
                isFavorite={savedIds.has(item.id)}
                onFavorite={toggleFavorite}
                onAdd={addToCart}
              />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
