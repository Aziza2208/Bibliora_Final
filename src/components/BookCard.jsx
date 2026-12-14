import BookCover from './BookCover.jsx';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { money } from '../utils/catalog.js';
function BookCard({ book, isFavorite = false, onFavorite, onAdd }) {
  return (
    <article className="book-card">
      <div className="book-image">
        <Link to={`/books/${book.id}`} aria-label={`Details: ${book.title}`}>
          <BookCover book={book} width="240" height="360" />
        </Link>
        {onFavorite && (
          <button
            className={`favorite-btn ${isFavorite ? 'saved' : ''}`}
            type="button"
            aria-label={`${isFavorite ? 'Remove' : 'Save'} ${book.title} ${isFavorite ? 'from' : 'to'} favorites`}
            aria-pressed={isFavorite}
            onClick={() => onFavorite(book)}
          >
            <Icon name="heart" />
          </button>
        )}
      </div>
      <div className="book-info">
        <span className="book-category">Genre: {book.category}</span>
        <h3>
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h3>
        <p>
          {book.author}
          {book.year && <span className="book-year"> · {book.year}</span>}
        </p>
        <div className="book-bottom">
          <div className="price-stack">
            {book.oldPrice && <del>{money(book.oldPrice)}</del>}
            <strong>{money(book.price)}</strong>
          </div>
          {onAdd && (
            <button
              className="add-btn"
              type="button"
              aria-label={`Add ${book.title} to cart`}
              onClick={() => onAdd(book)}
            >
              <Icon name="bag" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
export default memo(BookCard);
