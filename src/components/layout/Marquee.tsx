export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="mb-5 overflow-hidden py-[26px]" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) =>
          items.map((item, index) => (
            <span
              key={`${copy}-${index}`}
              className="inline-flex items-center gap-12 whitespace-nowrap pr-12 font-[family-name:var(--display)] text-[clamp(1.5rem,3vw,2.2rem)] font-semibold text-[color-mix(in_srgb,var(--text)_60%,transparent)] after:size-2 after:rounded-full after:bg-[color:var(--g1)] after:content-['']">
              {item}
            </span>
          )),
        )}
      </div>
    </div>
  );
}
