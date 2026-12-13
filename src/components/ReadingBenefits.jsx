import Icon from './Icon.jsx';
export default function ReadingBenefits() {
  return (
    <section className="reading-benefits" aria-label="Why Bibliora">
      <div>
        <Icon name="book" />
        <span>
          <strong>Curated Collection</strong>
          <small>30 books, six genres</small>
        </span>
      </div>
      <div>
        <Icon name="heart" />
        <span>
          <strong>Save Your Favorites</strong>
          <small>Build your reading list</small>
        </span>
      </div>
      <div>
        <Icon name="bag" />
        <span>
          <strong>Easy Ordering</strong>
          <small>Simple demo checkout</small>
        </span>
      </div>
      <div>
        <Icon name="clock" />
        <span>
          <strong>Track Your Order</strong>
          <small>10-hour delivery simulation</small>
        </span>
      </div>
    </section>
  );
}
