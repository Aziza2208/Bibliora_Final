import { useEffect, useState } from 'react';
import { USE_EDITION_PHOTOS } from '../config.js';

export default function BookCover({ book, loading = 'lazy', ...props }) {
  const [photoReady, setPhotoReady] = useState(false);

  // Optional photo: preload it in the background and swap only after it has loaded,
  // so the reader never sees an empty frame. Cleanup cancels the download.
  useEffect(() => {
    if (!USE_EDITION_PHOTOS || !book.coverUrl) return undefined;
    let active = true;
    const photo = new Image();
    photo.onload = () => {
      if (active && photo.naturalWidth > 1) setPhotoReady(true);
    };
    photo.src = book.coverUrl;
    return () => {
      active = false;
      photo.src = '';
    };
  }, [book.coverUrl]);

  return (
    <img
      {...props}
      src={photoReady ? book.coverUrl : book.cover}
      alt={`Cover of ${book.title}`}
      loading={loading}
    />
  );
}
