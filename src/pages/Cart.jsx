import BookCover from '../components/BookCover.jsx';
import { Link } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import { money, total } from '../utils/catalog.js';
import { EmptyState } from '../components/States.jsx';
export default function Cart() {
  const { cart, changeQuantity, removeCart } = useStore();
  return (
    <section className="page-width content-page">
      <span className="eyebrow">YOUR SELECTION</span>
      <h1>Shopping bag.</h1>
      {!cart.length ? (
        <EmptyState title="Your bag is empty" message="Find something worth reading.">
          <Link className="button" to="/books">
            Browse books
          </Link>
        </EmptyState>
      ) : (
        <div className="checkout-layout">
          <div>
            {cart.map((b) => (
              <article className="cart-row" key={b.id}>
                <BookCover book={b} />
                <div>
                  <h2>
                    <Link to={`/books/${b.id}`}>{b.title}</Link>
                  </h2>
                  <p>{b.author}</p>
                  <p>{money(b.price)}</p>
                  <div className="quantity">
                    <button
                      aria-label={`Decrease ${b.title} quantity`}
                      disabled={b.quantity <= 1}
                      onClick={() => changeQuantity(b.id, b.quantity - 1)}
                    >
                      −
                    </button>
                    <span aria-live="polite">{b.quantity}</span>
                    <button
                      aria-label={`Increase ${b.title} quantity`}
                      disabled={b.quantity >= 99}
                      onClick={() => changeQuantity(b.id, b.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button className="text-btn" onClick={() => removeCart(b.id)}>
                    Remove
                  </button>
                </div>
                <strong>{money(b.price * b.quantity)}</strong>
              </article>
            ))}
          </div>
          <aside className="summary">
            <h2>Order summary</h2>
            <p>
              Total <strong>{money(total(cart))}</strong>
            </p>
            <small>Demo delivery is free.</small>
            <Link className="button" to="/checkout">
              Checkout →
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
