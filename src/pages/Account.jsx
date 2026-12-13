import { Link, Navigate } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import { deliveryProgress, money, orderSteps } from '../utils/catalog.js';
export default function Account() {
  const { user, logout, orders } = useStore();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <section className="page-width content-page account-page">
      <span className="eyebrow">YOUR PERSONAL READING ROOM</span>
      <h1>Hello, {user.name}.</h1>
      <div className="account-grid">
        <article className="summary">
          <h2>My profile</h2>
          <p>
            Name <strong>{user.name}</strong>
          </p>
          <p>
            Email <strong>{user.email}</strong>
          </p>
          <Link className="button outline" to="/favorites">
            My favorites
          </Link>
          <Link className="button outline" to="/cart">
            My bag
          </Link>
          <button className="button" onClick={logout}>
            Sign out
          </button>
        </article>
        <section className="tracking-panel">
          <h2>My orders</h2>
          {orders.length === 0 ? (
            <p>
              No orders yet.{' '}
              <Link className="back" to="/books">
                Explore books
              </Link>
            </p>
          ) : (
            orders.map((order) => (
              <article className="account-order" key={order.id}>
                <h3>{order.id}</h3>
                <p>
                  {order.items.length} title(s) · {money(order.total)}
                </p>
                <p>{orderSteps[deliveryProgress(order.date).status]}</p>
                <Link className="button outline" to={`/tracking?id=${order.id}`}>
                  Track order
                </Link>
              </article>
            ))
          )}
        </section>
      </div>
    </section>
  );
}
