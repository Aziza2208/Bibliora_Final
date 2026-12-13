import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import { validateCheckout, total, money } from '../utils/catalog.js';
import { EmptyState } from '../components/States.jsx';
const fields = [
  ['name', 'Full name', 'text', 'name'],
  ['email', 'Email', 'email', 'email'],
  ['phone', 'Phone', 'tel', 'tel'],
  ['city', 'City', 'text', 'address-level2'],
  ['address', 'Delivery address', 'text', 'street-address'],
];
export default function Checkout() {
  const { cart, placeOrder, user } = useStore();
  const [values, setValues] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    city: '',
    address: '',
    payment: 'Cash on delivery',
  });
  const [order, setOrder] = useState(null);
  const [touched, setTouched] = useState({});
  const errors = validateCheckout(values);
  const valid = Object.keys(errors).length === 0;
  function submit(e) {
    e.preventDefault();
    if (valid && cart.length) setOrder(placeOrder(values));
  }
  if (!user)
    return (
      <section className="page-width content-page">
        <EmptyState title="Sign in to checkout" message="Your bag will be saved when you sign in.">
          <Link className="button" to="/login?next=checkout">
            Sign in
          </Link>
          <Link className="button outline" to="/register?next=checkout">
            Create account
          </Link>
        </EmptyState>
      </section>
    );
  if (order)
    return (
      <section className="page-width content-page">
        <div className="state" role="status">
          <span className="success-mark">✓</span>
          <h1>Thank you for your order.</h1>
          <p>
            Order ID: <strong>{order.id}</strong>
          </p>
          <Link className="button" to={`/tracking?id=${order.id}`}>
            Track your order
          </Link>
        </div>
      </section>
    );
  return (
    <section className="page-width content-page">
      <span className="eyebrow">THE FINAL CHAPTER</span>
      <h1>Checkout.</h1>
      {!cart.length ? (
        <EmptyState title="Your bag is empty">
          <Link className="button" to="/books">
            Shop books
          </Link>
        </EmptyState>
      ) : (
        <div className="checkout-layout">
          <form noValidate onSubmit={submit} className="checkout-form">
            <h2>Delivery details</h2>
            <p className="fine">Demo only. Use fictional details; no real payment is collected.</p>
            {fields.map(([key, label, type, auto]) => (
              <div className="field" key={key}>
                <label htmlFor={key}>{label} *</label>
                <input
                  id={key}
                  type={type}
                  autoComplete={auto}
                  required
                  value={values[key]}
                  aria-invalid={Boolean(touched[key] && errors[key])}
                  aria-describedby={touched[key] && errors[key] ? `${key}-error` : undefined}
                  onBlur={() => setTouched((t) => ({ ...t, [key]: true }))}
                  onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
                />
                {touched[key] && errors[key] && (
                  <p className="error" id={`${key}-error`}>
                    {errors[key]}
                  </p>
                )}
              </div>
            ))}
            <div className="field">
              <label htmlFor="payment">Payment method</label>
              <select
                id="payment"
                value={values.payment}
                onChange={(e) => setValues((v) => ({ ...v, payment: e.target.value }))}
              >
                <option>Cash on delivery</option>
                <option>Demo card payment (no card data)</option>
              </select>
            </div>
            <button className="button" disabled={!valid} type="submit">
              Place demo order
            </button>
            {!valid && <p className="fine">Complete all required fields to continue.</p>}
          </form>
          <aside className="summary">
            <h2>Order summary</h2>
            {cart.map((b) => (
              <p key={b.id}>
                {b.title} × {b.quantity}
              </p>
            ))}
            <p>
              Total <strong>{money(total(cart))}</strong>
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
