import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import { deliveryProgress, money, orderSteps, remainingTime } from '../utils/catalog.js';
// The status only changes at 2 h and 10 h and the countdown shows minutes, so 30 s is enough.
const REFRESH_MS = 30 * 1000;

export default function OrderTracking() {
  const [params] = useSearchParams();
  const { orders, user } = useStore();
  const [input, setInput] = useState(params.get('id') || '');
  const [search, setSearch] = useState(params.get('id') || '');
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), REFRESH_MS);
    return () => clearInterval(timer);
  }, []);
  const found = orders.find((o) => o.id.toUpperCase() === search.toUpperCase());
  const progress = found ? deliveryProgress(found.date, now) : null;
  return (
    <section className="page-width content-page">
      <span className="eyebrow">FOLLOW YOUR STORY</span>
      <h1>Track your order.</h1>
      {!user ? (
        <div className="state">
          <h2>Sign in to track your books</h2>
          <p>Your orders are saved in your personal account.</p>
          <Link className="button" to="/login">
            Sign in
          </Link>
        </div>
      ) : (
        <>
          <form
            className="track-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSearch(input.trim());
            }}
          >
            <label htmlFor="order-id">Order ID</label>
            <div className="action-row">
              <input
                id="order-id"
                placeholder="BIB-XXXXXXXX"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button className="button" disabled={!input.trim()}>
                Track
              </button>
            </div>
          </form>
          {search && !found && <p role="status">No order found. Check the ID and try again.</p>}
          {found && (
            <article className="tracking-panel">
              <h2>{found.id}</h2>
              <p>Placed {new Date(found.date).toLocaleString()}</p>
              <p>
                Estimated delivery: <strong>{new Date(progress.estimated).toLocaleString()}</strong>
              </p>
              <ol className="timeline" aria-label="Delivery progress">
                {orderSteps.map((s, i) => (
                  <li
                    key={s}
                    aria-current={i === progress.status ? 'step' : undefined}
                    className={i <= progress.status ? 'completed' : ''}
                  >
                    <span>{i < progress.status ? '✓' : i + 1}</span>
                    {s}
                    <small>{['2 hours', '8 hours', 'Complete'][i]}</small>
                  </li>
                ))}
              </ol>
              <p className="delivery-note" role="status">
                {progress.status === 2
                  ? 'Your books have been delivered.'
                  : `${progress.status === 0 ? 'Packing' : 'Delivery'} time remaining: ${remainingTime(progress.remaining)}`}
              </p>
              <h3>Order details</h3>
              {found.items.map((b) => (
                <p key={b.id}>
                  {b.title} × {b.quantity}
                </p>
              ))}
              <p>
                Total: <strong>{money(found.total)}</strong>
              </p>
              <h3>Status history</h3>
              {progress.history.map((h) => (
                <p key={h.status}>
                  {h.status} — {new Date(h.date).toLocaleString()}
                </p>
              ))}
              <p className="fine">
                Student demo: 2 hours of packing + 8 hours in transit. Status is calculated from the
                order date even if you close the browser. No real shipment.
              </p>
            </article>
          )}
          {orders.length > 0 && (
            <section className="order-list">
              <h2>Recent orders</h2>
              {orders.map((o) => (
                <button
                  className="text-btn"
                  key={o.id}
                  onClick={() => {
                    setInput(o.id);
                    setSearch(o.id);
                  }}
                >
                  {o.id} · {orderSteps[deliveryProgress(o.date, now).status]} · {money(o.total)}
                </button>
              ))}
            </section>
          )}
        </>
      )}
    </section>
  );
}
