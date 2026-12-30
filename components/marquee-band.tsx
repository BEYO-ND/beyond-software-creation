import { RichText } from "@/components/rich-text";

export function MarqueeBand({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-hairline bg-raised py-4 text-ink" aria-hidden="true">
      <div className="marquee-track px-6">
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-4 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span className={`h-1.5 w-1.5 ${i % 2 === 0 ? "bg-accent" : "bg-red"}`} />
            <RichText text={item} />
          </span>
        ))}
      </div>
    </div>
  );
}
