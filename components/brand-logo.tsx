import Image from "next/image";

/**
 * Official BEYO.ND lockup — exact 580:440 ratio, unoptimized so Next never
 * re-encodes pixels, zero filters/shadows/opacity animation on the artwork.
 * Never render below 120px wide; only on dark Void surfaces (never Lumen, never inside the 3D/hero scene).
 */
export function BrandLockup({
  width = 120,
  priority = false,
  alt = "BEYO.ND",
}: {
  width?: 120 | 132 | 136 | 152;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <Image
      src="/brand/beyond-lockup.png"
      alt={alt}
      width={580}
      height={440}
      unoptimized
      priority={priority}
      sizes={`${width}px`}
      className="brand-logo-img h-auto"
      style={{ width: `${width}px`, height: "auto" }}
    />
  );
}

/**
 * Official BEYO.ND symbol — exact 1:1 ratio. Minimum 32px in chrome (brand minimum is 24px).
 */
export function BrandSymbol({
  size = 38,
  decorative = false,
  priority = false,
}: {
  size?: 32 | 36 | 38;
  decorative?: boolean;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/beyond-symbol.png"
      alt={decorative ? "" : "BEYO.ND"}
      width={294}
      height={294}
      unoptimized
      priority={priority}
      sizes={`${size}px`}
      className="brand-logo-img"
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
}
