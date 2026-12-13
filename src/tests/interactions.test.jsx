import { it, expect, vi } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import StoreProvider from '../context/StoreProvider.jsx';
import Catalog from '../components/Catalog.jsx';
import Checkout from '../pages/Checkout.jsx';
const books = [
  {
    id: '1',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Classics',
    price: 4500,
    cover: '/covers/book-01.svg',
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
const wrap = (ui) => (
  <MemoryRouter>
    <StoreProvider>{ui}</StoreProvider>
  </MemoryRouter>
);
it('clicks a shelf genre, resets and searches the catalog', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, json: async () => books }))
  );
  try {
    const user = userEvent.setup();
    render(wrap(<Catalog />));
    await screen.findByRole('heading', { name: 'The Hobbit' });
    const scroll = vi.fn();
    document.getElementById('catalog').scrollIntoView = scroll;
    await user.click(screen.getByRole('button', { name: 'Classics' }));
    expect(scroll).toHaveBeenCalledWith({ block: 'start' });
    expect(screen.queryByRole('heading', { name: 'The Hobbit' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'View All Books' }));
    expect(scroll).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('heading', { name: 'The Hobbit' })).toBeInTheDocument();
    await user.type(screen.getByRole('searchbox'), 'Tolkien');
    await waitFor(() =>
      expect(screen.queryByRole('heading', { name: 'Pride and Prejudice' })).not.toBeInTheDocument()
    );
    expect(screen.getByRole('heading', { name: 'The Hobbit' })).toBeInTheDocument();
  } finally {
    vi.unstubAllGlobals();
  }
});
it('toggles favorite and adds a book to cart', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, json: async () => books }))
  );
  try {
    const user = userEvent.setup();
    render(wrap(<Catalog />));
    const heading = await screen.findByRole('heading', { name: 'The Hobbit' });
    const card = within(heading.closest('article'));
    await user.click(card.getByRole('button', { name: 'Save The Hobbit to favorites' }));
    expect(card.getByRole('button', { name: 'Remove The Hobbit from favorites' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await user.click(card.getByRole('button', { name: 'Add The Hobbit to cart' }));
    expect(JSON.parse(localStorage.getItem('bibliora-cart'))[0].quantity).toBe(1);
    await user.click(card.getByRole('button', { name: 'Remove The Hobbit from favorites' }));
    expect(card.getByRole('button', { name: 'Save The Hobbit to favorites' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  } finally {
    vi.unstubAllGlobals();
  }
});
it('shows checkout validation and creates a demo order only after valid input', async () => {
  localStorage.setItem(
    'bibliora-accounts-v2',
    JSON.stringify([{ name: 'Demo Reader', email: 'demo@example.com' }])
  );
  localStorage.setItem('bibliora-session-v2', JSON.stringify('demo@example.com'));
  localStorage.setItem(
    'bibliora-collections-v2',
    JSON.stringify({ 'demo@example.com': { cart: [{ ...books[0], quantity: 1 }], favorites: [] } })
  );
  const user = userEvent.setup();
  render(wrap(<Checkout />));
  const submit = screen.getByRole('button', { name: 'Place demo order' });
  expect(submit).toBeDisabled();
  await user.clear(screen.getByLabelText(/Email/));
  await user.type(screen.getByLabelText(/Email/), 'bad');
  await user.tab();
  expect(screen.getByText('Enter a valid email.')).toBeInTheDocument();
  await user.clear(screen.getByLabelText(/Email/));
  await user.type(screen.getByLabelText(/Email/), 'demo@example.com');
  await user.type(screen.getByLabelText(/Phone/), '77001234567');
  await user.type(screen.getByLabelText(/City/), 'Almaty');
  await user.type(screen.getByLabelText(/Delivery address/), 'Demo Street 1');
  expect(submit).toBeEnabled();
  await user.click(submit);
  expect(
    await screen.findByRole('heading', { name: 'Thank you for your order.' })
  ).toBeInTheDocument();
  expect(
    JSON.parse(localStorage.getItem('bibliora-collections-v2'))['demo@example.com'].cart
  ).toEqual([]);
});

it('filters the special offer and restores the full catalog', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({
      ok: true,
      json: async () => [books[0], { ...books[1], oldPrice: 6500, price: 3900 }],
    }))
  );
  try {
    const user = userEvent.setup();
    render(wrap(<Catalog showPromotion />));
    await screen.findByRole('heading', { name: 'The Hobbit' });
    await user.click(screen.getByRole('button', { name: /Shop the Sale/ }));
    expect(screen.getByRole('heading', { name: 'Sale Books' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Pride and Prejudice' })).not.toBeInTheDocument();
    expect(screen.getByText('3,900 ₸')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'View All Books' }));
    expect(screen.getByRole('heading', { name: 'Pride and Prejudice' })).toBeInTheDocument();
  } finally {
    vi.unstubAllGlobals();
  }
});
