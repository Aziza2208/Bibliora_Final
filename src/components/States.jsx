export function Loader() {
  return (
    <div className="state" role="status">
      <span className="spinner" aria-hidden="true" />
      Loading stories…
    </div>
  );
}
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state" role="alert">
      <h2>Something went wrong</h2>
      <p>{message}</p>
      <button className="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
export function EmptyState({
  title = 'No books found',
  message = 'Try another title, author or genre.',
  children,
}) {
  return (
    <div className="state">
      <h2>{title}</h2>
      <p>{message}</p>
      {children}
    </div>
  );
}
