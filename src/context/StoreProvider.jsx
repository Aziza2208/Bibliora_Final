import { useCallback, useEffect, useMemo, useState } from 'react';
import { StoreContext } from './Store.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { total } from '../utils/catalog.js';
import { passwordHash } from '../utils/account.js';

const empty = [];

export default function StoreProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('bibliora-theme', 'light');
  const [guestFavorites, setGuestFavorites] = useLocalStorage('bibliora-favorites', []);
  const [guestCart, setGuestCart] = useLocalStorage('bibliora-cart', []);
  const [orders, setOrders] = useLocalStorage('bibliora-orders', []);
  const [accounts, setAccounts] = useLocalStorage('bibliora-accounts-v2', []);
  const [session, setSession] = useLocalStorage('bibliora-session-v2', null);
  const [collections, setCollections] = useLocalStorage('bibliora-collections-v2', {});
  // Short-lived UI message ("added to your bag"); not persisted.
  const [toast, setToast] = useState(null);

  const account = accounts.find((a) => a.email === session);
  const email = account?.email;
  const user = useMemo(
    () => (account ? { name: account.name, email: account.email } : null),
    [account]
  );
  const favorites = email ? collections[email]?.favorites || empty : guestFavorites;
  const cart = email ? collections[email]?.cart || empty : guestCart;
  const myOrders = useMemo(
    () => (email ? orders.filter((o) => o.owner === email) : empty),
    [orders, email]
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    [setTheme]
  );

  const showToast = useCallback(
    (message, action) => setToast({ id: Date.now(), message, action }),
    []
  );
  const dismissToast = useCallback(() => setToast(null), []);

  // Guests keep their bag and favorites in their own keys; signed-in readers in `collections`.
  const updateCollection = useCallback(
    (key, update) => {
      if (!email) {
        (key === 'cart' ? setGuestCart : setGuestFavorites)(update);
        return;
      }
      setCollections((old) => ({
        ...old,
        [email]: { ...old[email], [key]: update(old[email]?.[key] || []) },
      }));
    },
    [email, setGuestCart, setGuestFavorites, setCollections]
  );

  const toggleFavorite = useCallback(
    (book) =>
      updateCollection('favorites', (old) =>
        old.some((b) => b.id === book.id) ? old.filter((b) => b.id !== book.id) : [...old, book]
      ),
    [updateCollection]
  );

  const addToCart = useCallback(
    (book) => {
      updateCollection('cart', (old) =>
        old.some((b) => b.id === book.id)
          ? old.map((b) =>
              b.id === book.id ? { ...book, quantity: Math.min(99, b.quantity + 1) } : b
            )
          : [...old, { ...book, quantity: 1 }]
      );
      showToast(`${book.title} added to your bag.`, { to: '/cart', label: 'View bag' });
    },
    [updateCollection, showToast]
  );

  const changeQuantity = useCallback(
    (id, n) =>
      updateCollection('cart', (old) =>
        old.map((b) => (b.id === id ? { ...b, quantity: Math.max(1, Math.min(99, n)) } : b))
      ),
    [updateCollection]
  );

  const removeCart = useCallback(
    (id) => updateCollection('cart', (old) => old.filter((b) => b.id !== id)),
    [updateCollection]
  );

  const enterAccount = useCallback(
    (address) => {
      // Move guest selections into the reader's personal collection.
      setCollections((old) => {
        const saved = old[address] || {};
        const nextCart = [...(saved.cart || [])];
        for (const book of guestCart) {
          const index = nextCart.findIndex((b) => b.id === book.id);
          if (index < 0) nextCart.push(book);
          else
            nextCart[index] = {
              ...nextCart[index],
              quantity: Math.min(99, nextCart[index].quantity + book.quantity),
            };
        }
        const nextFavorites = [...(saved.favorites || [])];
        for (const book of guestFavorites)
          if (!nextFavorites.some((b) => b.id === book.id)) nextFavorites.push(book);
        return { ...old, [address]: { cart: nextCart, favorites: nextFavorites } };
      });
      setGuestCart([]);
      setGuestFavorites([]);
      setSession(address);
    },
    [guestCart, guestFavorites, setCollections, setGuestCart, setGuestFavorites, setSession]
  );

  const register = useCallback(
    async (name, address, password) => {
      const normalized = address.trim().toLowerCase();
      if (accounts.some((a) => a.email === normalized)) return 'This email is already registered.';
      const salt = crypto.randomUUID();
      const hash = await passwordHash(password, salt);
      setAccounts((old) => [...old, { name: name.trim(), email: normalized, salt, hash }]);
      enterAccount(normalized);
      return '';
    },
    [accounts, setAccounts, enterAccount]
  );

  const login = useCallback(
    async (address, password) => {
      const normalized = address.trim().toLowerCase();
      const found = accounts.find((a) => a.email === normalized);
      if (!found || (await passwordHash(password, found.salt)) !== found.hash)
        return 'Incorrect email or password.';
      enterAccount(normalized);
      return '';
    },
    [accounts, enterAccount]
  );

  const logout = useCallback(() => setSession(null), [setSession]);

  const placeOrder = useCallback(
    (customer) => {
      if (!cart.length || !email) return null;
      const order = {
        id: 'BIB-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
        date: new Date().toISOString(),
        owner: email,
        items: cart,
        total: total(cart),
        customer: { name: customer.name, city: customer.city, payment: customer.payment },
      };
      setOrders((old) => [order, ...old]);
      updateCollection('cart', () => []);
      return order;
    },
    [cart, email, setOrders, updateCollection]
  );

  // One stable object: consumers re-render only when something they can read has changed.
  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      favorites,
      toggleFavorite,
      cart,
      addToCart,
      changeQuantity,
      removeCart,
      orders: myOrders,
      placeOrder,
      user,
      register,
      login,
      logout,
      toast,
      dismissToast,
    }),
    [
      theme,
      toggleTheme,
      favorites,
      toggleFavorite,
      cart,
      addToCart,
      changeQuantity,
      removeCart,
      myOrders,
      placeOrder,
      user,
      register,
      login,
      logout,
      toast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
