import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link className="logo" to="/">
            <Icon name="book" /> BIBLIORA
          </Link>
          <p>Every page tells a story.</p>
          <p>
            Independent minds. Timeless words.
            <br />A little magic for every bookshelf.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link to="/books">All books</Link>
          <Link to="/favorites">Your favorites</Link>
        </div>
        <div>
          <h2>Customer care</h2>
          <Link to="/cart">Shopping bag</Link>
          <Link to="/tracking">Track an order</Link>
          <Link to="/account">My account</Link>
        </div>
        <div>
          <h2>About</h2>
          <p>Almaty, Kazakhstan</p>
          <p>
            Student demonstration store.
            <br />
            No real payments or shipping.
          </p>
        </div>
      </div>
      <div className="footer-end">
        © {new Date().getFullYear()} Bibliora · Every page tells a story.
      </div>
    </footer>
  );
}
