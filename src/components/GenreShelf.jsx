import { genres } from '../utils/catalog.js';

// One spine per genre: leather colour, height/width and a small gold emblem.
const spines = {
  Classics: {
    tone: 'classics',
    icon: 'M12 7C9.5 5 6 5 3 6.5V19c3-1.5 6.5-1.5 9 .5 2.5-2 6-2 9-.5V6.5C18 5 14.5 5 12 7ZM12 7v12.5',
  },
  Romance: {
    tone: 'romance',
    icon: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z',
  },
  Fantasy: {
    tone: 'fantasy',
    icon: 'M3.5 21V11H6V8h2.5v3H10V5.5L12 3l2 2.5V11h1.5V8H18v3h2.5v10ZM10 21v-4a2 2 0 0 1 4 0v4',
  },
  Mystery: { tone: 'mystery', icon: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM14.5 14.5l6 6' },
  Psychology: {
    tone: 'psychology',
    icon: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.2 1.1 2V16h5v-.2c0-.8.4-1.5 1.1-2A6 6 0 0 0 12 3Z',
  },
  'Self-Development': {
    tone: 'growth',
    icon: 'M2.5 20 9 10.5l4 5 3-3.5 5.5 8ZM19.2 6a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0Z',
  },
};

function GenreBook({ name, active, onSelect }) {
  const spine = spines[name];
  return (
    <button
      type="button"
      className={`spine spine--${spine.tone} ${active ? 'selected' : ''}`}
      aria-pressed={active}
      onClick={() => onSelect(name)}
    >
      <svg className="spine-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={spine.icon} />
      </svg>
      <span className="spine-label">{name}</span>
      <span className="spine-ribbon" aria-hidden="true" />
    </button>
  );
}

// Decorative objects on the shelf. They are hidden from screen readers and are not buttons.
function ShelfDecor({ side }) {
  if (side === 'left')
    return (
      <span className="shelf-decor book-stack" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    );
  return (
    <svg className="shelf-decor plant" viewBox="0 0 80 120" aria-hidden="true" focusable="false">
      <path className="leaf" d="M40 70C30 52 14 50 6 56c10 2 20 8 30 20Z" />
      <path className="leaf" d="M40 70C50 50 66 46 76 50c-10 4-20 10-32 22Z" />
      <path className="leaf" d="M40 72C34 46 38 26 48 12c0 18-2 36-6 60Z" />
      <path className="leaf dark" d="M40 72C42 50 30 34 20 28c6 14 12 28 18 44Z" />
      <path className="pot" d="M22 74h36l-5 40H27Z" />
      <path className="pot-rim" d="M19 70h42v8H19Z" />
    </svg>
  );
}

function GenreShelf({ selectedGenre, onGenreChange, children }) {
  return (
    <section className="genre-section" id="genre-shelf" aria-labelledby="genre-title">
      <span className="eyebrow">THE BIBLIORA LIBRARY</span>
      <h2 id="genre-title">
        Find your <i>genre.</i>
      </h2>
      <p>Pull a book from the shelf and discover its stories.</p>
      <div className="bookcase">
        <div className="bookcase-row">
          <ShelfDecor side="left" />
          <div className="spines">
            {children ||
              genres.map((name) => (
                <GenreShelf.Book
                  key={name}
                  name={name}
                  active={selectedGenre === name}
                  onSelect={onGenreChange}
                />
              ))}
          </div>
          <ShelfDecor side="right" />
        </div>
        <div className="bookcase-plank" aria-hidden="true" />
      </div>
      <button
        type="button"
        className="button outline"
        aria-pressed={selectedGenre === 'All Books'}
        onClick={() => onGenreChange('All Books')}
      >
        View All Books
      </button>
    </section>
  );
}

GenreShelf.Book = GenreBook;
export default GenreShelf;
