import { Link } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import BookCard from '../components/BookCard.jsx';
import { EmptyState } from '../components/States.jsx';
export default function Favorites() {
  const { favorites, toggleFavorite, addToCart } = useStore();
  return (
    <section className="page-width content-page">
      <span className="eyebrow">YOUR PERSONAL COLLECTION</span>
      <h1>Favorites.</h1>
      {favorites.length ? (
        <>
          {/* Keeps the heading order h1 → h2 → h3 (book titles) for screen readers. */}
          <h2 className="sr-only">Saved books</h2>
          <div className="books-grid">
            {favorites.map((b) => (
              <BookCard
                key={b.id}
                book={b}
                isFavorite
                onFavorite={toggleFavorite}
                onAdd={addToCart}
              />
            ))}
          </div>
        </>
      ) : (
        <EmptyState title="Your shelf is waiting" message="Save the stories you love.">
          <Link className="button" to="/books">
            Explore books
          </Link>
        </EmptyState>
      )}
    </section>
  );
}
