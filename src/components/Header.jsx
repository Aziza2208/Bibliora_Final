import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import Icon from './Icon.jsx';
export default function Header() {
  const { theme, toggleTheme, favorites, cart, user } = useStore();
  const cartCount = cart.reduce((n, b) => n + b.quantity, 0);
  return (
    // One <header> landmark around the announcement bar and the navigation row.
    <header className="site-header">
      <div className="announcement">
        CURATED BOOKS <span>✦</span> SIX GENRES <span>✦</span> YOUR NEXT BEAUTIFUL STORY
      </div>
      <div className="header">
        <Link to="/" className="logo">
          <Icon name="book" />{' '}
          <span>
            BIBLIORA<small>ONLINE BOOKSTORE</small>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink end to="/">
            Home
          </NavLink>
          <NavLink end to="/books">
            All Books
          </NavLink>
          <NavLink to="/tracking">Track Order</NavLink>
        </nav>
        <div className="header-actions">
          <Link className="icon-btn account-link" to={user ? '/account' : '/login'}>
            <Icon name="user" />
            <span>{user ? 'Account' : 'Login'}</span>
          </Link>
          {/* Visible count + hidden word: the accessible name matches what is on screen. */}
          <Link className="icon-btn" to="/favorites">
            <Icon name="heart" />
            <span className="sr-only">Favorites, </span>
            <span>{favorites.length}</span>
          </Link>
          <Link className="icon-btn" to="/cart">
            <Icon name="bag" />
            <span className="sr-only">Bag, </span>
            <span>{cartCount}</span>
          </Link>
          <button
            className="icon-btn"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </div>
    </header>
  );
}
