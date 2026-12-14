import { it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GenreShelf from '../components/GenreShelf.jsx';
import BookCard from '../components/BookCard.jsx';
import { EmptyState, Loader, ErrorMessage } from '../components/States.jsx';
const book = {
  id: '1',
  title: 'Pride and Prejudice',
  author: 'Jane Austen',
  category: 'Classics',
  price: 4500,
  cover: '/covers/book-01.svg',
};
it('renders six genres and announces selected genre', () => {
  render(<GenreShelf selectedGenre="Classics" onGenreChange={vi.fn()} />);
  expect(screen.getAllByRole('button')).toHaveLength(7);
  expect(screen.getByRole('button', { name: 'Classics' })).toHaveAttribute('aria-pressed', 'true');
});
it('renders book cover alt, details and price', () => {
  render(
    <MemoryRouter>
      <BookCard book={book} />
    </MemoryRouter>
  );
  expect(screen.getByRole('img', { name: 'Cover of Pride and Prejudice' })).toBeInTheDocument();
  expect(screen.getByText('Genre: Classics')).toBeInTheDocument();
  expect(screen.getByText('4,500 ₸')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Details: Pride and Prejudice' })).toHaveAttribute(
    'href',
    '/books/1'
  );
});
it('shows the publication year next to the author when it is known', () => {
  render(
    <MemoryRouter>
      <BookCard book={{ ...book, year: '1813' }} />
    </MemoryRouter>
  );
  expect(screen.getByText('· 1813')).toBeInTheDocument();
});
it('renders an empty result message', () => {
  render(<EmptyState />);
  expect(screen.getByText('No books found')).toBeInTheDocument();
});
it('renders accessible loading and error states', () => {
  const { rerender } = render(<Loader />);
  expect(screen.getByRole('status')).toHaveTextContent('Loading');
  rerender(<ErrorMessage message="Offline" onRetry={vi.fn()} />);
  expect(screen.getByRole('alert')).toHaveTextContent('Offline');
});
