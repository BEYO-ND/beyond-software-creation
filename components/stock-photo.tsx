import Image from "next/image";

type StockPhotoProps = {
  src: string;
  alt: string;
  caption?: string;
  aspect?: "landscape" | "portrait" | "square";
  priority?: boolean;
  sizes?: string;
  className?: string;
};

const aspectClass = {
  landscape: "aspect-[3/2]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
} as const;

export function StockPhoto({
  src,
  alt,
  caption,
  aspect = "landscape",
  priority = false,
  sizes = "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw",
  className = "",
}: StockPhotoProps) {
  return (
    <figure className={`m-0 ${className}`} data-reveal="fade">
      <div className={`img-zoom relative overflow-hidden border border-hairline bg-raised ${aspectClass[aspect]}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized
          className="object-cover grayscale-[18%] contrast-[1.02]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>
      {caption ? (
        <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
