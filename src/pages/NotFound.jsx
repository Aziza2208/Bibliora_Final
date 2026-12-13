import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <section className="state content-page">
      <span className="eyebrow">404</span>
      <h1>This chapter is missing.</h1>
      <p>We couldn’t find that page.</p>
      <Link className="button" to="/">
        Back to home
      </Link>
    </section>
  );
}
