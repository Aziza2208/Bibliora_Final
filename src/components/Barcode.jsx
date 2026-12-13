// Decorative barcode drawn from the book id. It is not a real ISBN.
export default function Barcode({ seed }) {
  const bars = [];
  let x = 0;
  let state = Number(seed) * 7919 + 13;
  while (x < 100) {
    state = (state * 9301 + 49297) % 233280;
    const width = 1 + (state % 3);
    bars.push({ x, width });
    x += width + 1 + (state % 2);
  }
  return (
    <svg className="barcode" viewBox="0 0 100 36" aria-hidden="true" focusable="false">
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} y="0" width={bar.width} height="36" />
      ))}
    </svg>
  );
}
