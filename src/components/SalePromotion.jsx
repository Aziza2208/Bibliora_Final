export default function SalePromotion({ onShop }) {
  return (
    <section className="promotion page-width" aria-labelledby="sale-title">
      <div className="promotion-inner">
        <div className="promotion-copy">
          <span className="eyebrow">SPECIAL OFFER · DEMO PRICES</span>
          <h2 id="sale-title">Book Lover’s Sale</h2>
          <p>Save 40% on three selected books.</p>
          <button type="button" className="button cream" onClick={onShop}>
            Shop the Sale →
          </button>
        </div>
        <div className="promotion-photo" aria-hidden="true" />
      </div>
    </section>
  );
}
