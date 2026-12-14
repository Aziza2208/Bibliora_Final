import { useId } from 'react';
export default function Filters({ sort, onSortChange }) {
  const id = useId();
  return (
    <div className="sort-filter">
      <label htmlFor={id}>Sort by</label>
      <select id={id} value={sort} onChange={(e) => onSortChange(e.target.value)}>
        <option value="default">Curated order</option>
        <option value="year-new">Newest first</option>
        <option value="price-low">Price: Low to high</option>
        <option value="price-high">Price: High to low</option>
        <option value="title-az">Title: A–Z</option>
        <option value="title-za">Title: Z–A</option>
      </select>
    </div>
  );
}
