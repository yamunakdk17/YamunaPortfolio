export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => items.map((item, index) => <span key={`${copy}-${index}`}>{item}</span>))}
      </div>
    </div>
  );
}
