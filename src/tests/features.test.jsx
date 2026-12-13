import { it, expect, vi, afterEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import StoreProvider from '../context/StoreProvider.jsx';
import Catalog from '../components/Catalog.jsx';
import Toast from '../components/Toast.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import CoverViewer from '../components/CoverViewer.jsx';
import Auth from '../pages/Auth.jsx';
import Account from '../pages/Account.jsx';
import { passwordHash } from '../utils/account.js';

const books = [
  {
    id: '1',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Classics',
    price: 4500,
    cover: '/covers/book-01.svg',
    isbn: '9780141439518',
    tagline: 'Wit, pride and a slow-burning romance.',
    backCover: 'Five daughters and one very proud visitor.',
  },
  {
    id: '2',
    title: 'The Hobbit',
    author: 'Tolkien',
    category: 'Fantasy',
    price: 6500,
    cover: '/covers/book-11.svg',
  },
];

afterEach(() => vi.unstubAllGlobals());

function renderWithStore(ui, route = '/') {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, json: async () => books }))
  );
  return render(
    <MemoryRouter initialEntries={[route]}>
      <StoreProvider>
        {ui}
        <Toast />
      </StoreProvider>
    </MemoryRouter>
  );
}

it('marks the last breadcrumb as the current page', () => {
  render(
    <MemoryRouter>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'The Hobbit' }]} />
    </MemoryRouter>
  );
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  expect(screen.getByText('The Hobbit')).toHaveAttribute('aria-current', 'page');
});

it('flips between the front and the back cover', async () => {
  const user = userEvent.setup();
  render(<CoverViewer book={books[0]} />);
  expect(screen.getByRole('img', { name: 'Cover of Pride and Prejudice' })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Back cover' }));
  expect(screen.getByText(books[0].backCover)).toBeInTheDocument();
  expect(screen.getByText('ISBN 9780141439518')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Front cover' }));
  expect(screen.queryByText(books[0].backCover)).not.toBeInTheDocument();
});

it('opens the catalog already filtered by the genre in the URL', async () => {
  renderWithStore(<Catalog />, '/books?genre=Fantasy');
  await screen.findByRole('heading', { name: 'The Hobbit' });
  expect(screen.getByRole('heading', { level: 2, name: 'Fantasy' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Pride and Prejudice' })).not.toBeInTheDocument();
});

it('shows a limited list first and moves focus to the first new book on "Show all"', async () => {
  const user = userEvent.setup();
  renderWithStore(<Catalog limit={1} />);
  await screen.findByRole('heading', { name: 'Pride and Prejudice' });
  expect(screen.queryByRole('heading', { name: 'The Hobbit' })).not.toBeInTheDocument();
  expect(screen.getByText('Showing 1 of 2 books')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Show all 2 books' }));
  expect(screen.getByRole('link', { name: 'The Hobbit' })).toHaveFocus();
});

it('confirms adding a book with a toast that links to the bag', async () => {
  const user = userEvent.setup();
  renderWithStore(<Catalog />);
  const heading = await screen.findByRole('heading', { name: 'The Hobbit' });
  await user.click(
    within(heading.closest('article')).getByRole('button', { name: 'Add The Hobbit to cart' })
  );
  const toast = screen.getByText('The Hobbit added to your bag.').closest('.toast');
  expect(within(toast).getByRole('link', { name: 'View bag' })).toHaveAttribute('href', '/cart');
  await user.click(within(toast).getByRole('button', { name: 'Dismiss notification' }));
  expect(screen.queryByText('The Hobbit added to your bag.')).not.toBeInTheDocument();
});

it('rejects a wrong password and signs in with the right one', async () => {
  const salt = 'test-salt';
  localStorage.setItem(
    'bibliora-accounts-v2',
    JSON.stringify([
      {
        name: 'Demo Reader',
        email: 'demo@example.com',
        salt,
        hash: await passwordHash('right-pass', salt),
      },
    ])
  );
  const user = userEvent.setup();
  renderWithStore(
    <Routes>
      <Route path="/login" element={<Auth />} />
      <Route path="/account" element={<Account />} />
    </Routes>,
    '/login'
  );
  await user.type(screen.getByLabelText(/Email/), 'demo@example.com');
  await user.type(screen.getByLabelText(/Password/), 'wrong-pass');
  await user.click(screen.getByRole('button', { name: 'Sign in' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email or password.');

  await user.clear(screen.getByLabelText(/Password/));
  await user.type(screen.getByLabelText(/Password/), 'right-pass');
  await user.click(screen.getByRole('button', { name: 'Sign in' }));
  expect(await screen.findByRole('heading', { name: 'Hello, Demo Reader.' })).toBeInTheDocument();
});
