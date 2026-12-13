import { useId } from 'react';
import Icon from './Icon.jsx';
export default function SearchBar({ search, onSearchChange }) {
  const id = useId();
  return (
    <div className="search-bar">
      <label htmlFor={id}>Search books</label>
      <div className="search-input">
        <Icon name="search" />
        <input
          id={id}
          type="search"
          value={search}
          placeholder="Title or author..."
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
}
