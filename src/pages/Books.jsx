import Catalog from '../components/Catalog.jsx';
export default function Books() {
  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">THE COLLECTION</span>
        <h1>Our library.</h1>
        <p>Thirty stories, six genres, endless possibilities.</p>
      </div>
      <Catalog />
    </>
  );
}
