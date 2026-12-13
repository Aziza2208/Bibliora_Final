import { useState } from 'react';
import { money } from '../utils/catalog.js';
import BookCover from './BookCover.jsx';
import Barcode from './Barcode.jsx';

export default function CoverViewer({ book }) {
  const [side, setSide] = useState('front');
  return (
    <div className="cover-viewer">
      <div className="cover-stage">
        {side === 'front' ? (
          <BookCover book={book} loading="eager" />
        ) : (
          <div
            className="back-cover"
            data-genre={book.category}
            role="group"
            aria-label={`Back cover of ${book.title}`}
          >
            <p className="back-tagline">{book.tagline}</p>
            <p className="back-text">{book.backCover || book.description}</p>
            <div className="back-footer">
              <span className="back-isbn">
                <Barcode seed={book.id} />
                {book.isbn && <small>ISBN {book.isbn}</small>}
              </span>
              <span>
                Bibliora
                <br />
                {money(book.price)}
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="cover-tabs" role="group" aria-label="Cover view">
        <button type="button" aria-pressed={side === 'front'} onClick={() => setSide('front')}>
          Front cover
        </button>
        <button type="button" aria-pressed={side === 'back'} onClick={() => setSide('back')}>
          Back cover
        </button>
      </div>
    </div>
  );
}
