import Icon from './Icon.jsx';
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">WELCOME TO BIBLIORA</span>
        <h1>
          Every book
          <br />
          holds a<br />
          <i>beautiful story.</i>
        </h1>
        <p>
          A curated collection of timeless classics, modern favorites and hidden gems for every
          reader.
        </p>
        <a className="button cream" href="#genre-shelf">
          Explore Collection <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
