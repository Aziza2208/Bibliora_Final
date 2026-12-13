import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import StoreProvider from './context/StoreProvider.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Ornament from './components/Ornament.jsx';
import Toast from './components/Toast.jsx';
import Home from './pages/Home.jsx';
import { Loader } from './components/States.jsx';

// Every page except Home is loaded on demand (React.lazy + Suspense).
const Books = lazy(() => import('./pages/Books.jsx'));
const BookDetails = lazy(() => import('./pages/BookDetails.jsx'));
const Favorites = lazy(() => import('./pages/Favorites.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const OrderTracking = lazy(() => import('./pages/OrderTracking.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const Auth = lazy(() => import('./pages/Auth.jsx'));
const Account = lazy(() => import('./pages/Account.jsx'));

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ScrollReset />
        <Header />
        <Ornament />
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/books" element={<Books />} />
              <Route path="/books/:id" element={<BookDetails />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/tracking" element={<OrderTracking />} />
              <Route path="/login" element={<Auth key="login" />} />
              <Route path="/register" element={<Auth key="register" registerMode />} />
              <Route path="/account" element={<Account />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        {/* Vintage pattern under the header and above the footer on every page. */}
        <Ornament />
        <Footer />
        <Toast />
      </StoreProvider>
    </BrowserRouter>
  );
}
