import { StockPhoto } from "@/components/stock-photo";
import type { StockPhotoItem } from "@/lib/data/stock-photos";

export function PhotoGrid({
  photos,
  columns = 3,
  captionPrefix,
}: {
  photos: StockPhotoItem[];
  columns?: 2 | 3 | 4;
  captionPrefix?: string;
}) {
  const colClass =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-4 ${colClass}`}>
      {photos.map((p, i) => (
        <StockPhoto
          key={p.src}
          src={p.src}
          alt={p.alt}
          caption={captionPrefix ? `${captionPrefix} ${String(i + 1).padStart(2, "0")}` : p.caption}
          sizes={columns === 4 ? "(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"}
        />
      ))}
    </div>
  );
}
