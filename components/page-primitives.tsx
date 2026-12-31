import Link from "next/link";
import type { ReactNode } from "react";
import { RichText } from "@/components/rich-text";
import { ArrowRightIcon } from "@/components/icons";

export function Breadcrumbs({
  items,
  ariaLabel,
}: {
  items: { label: string; href?: string }[];
  ariaLabel: string;
}) {
  return (
    <nav aria-label={ariaLabel} className="text-xs">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-ink-faint">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="inline-flex items-center gap-2.5">
              {i > 0 ? (
                <span aria-hidden="true" className="font-mono text-ink-faint">
                  /
                </span>
              ) : null}
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="inline-flex min-h-8 items-center text-ink-muted transition-colors hover:text-accent hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={
                    last
                      ? "inline-flex min-h-8 items-center font-medium text-ink"
                      : "text-ink-muted"
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Villa-inspired architectural meta bar: index/eyebrow left, technical tag right,
 * separated from the content by a crisp 1px rule.
 */
export function SectionIndex({
  label,
  meta,
  className = "",
}: {
  label: ReactNode;
  meta?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`section-index ${className}`} data-reveal>
      <span className="section-index-label">{typeof label === "string" ? <RichText text={label} /> : label}</span>
      {meta ? <span className="section-index-meta">{typeof meta === "string" ? <RichText text={meta} /> : meta}</span> : null}
    </div>
  );
}

/**
 * Editorial section header: meta rule bar + asymmetric 12-col heading + lead / CTA slot.
 */
export function SectionHeader({
  eyebrow,
  index,
  meta,
  title,
  lead,
  action,
  level = 2,
  className = "",
}: {
  eyebrow?: ReactNode;
  index?: string;
  meta?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: { label: string; href: string };
  level?: 2 | 3;
  className?: string;
}) {
  const HeadingTag = level === 3 ? "h3" : "h2";
  const leftLabel =
    eyebrow !== undefined ? (
      typeof eyebrow === "string" ? (
        <RichText text={eyebrow} />
      ) : (
        eyebrow
      )
    ) : index ? (
      <span lang="en" dir="ltr">
        {index}
      </span>
    ) : (
      ""
    );
  return (
    <div className={className}>
      {eyebrow !== undefined || index || meta ? (
        <SectionIndex
          label={leftLabel}
          meta={meta ? <RichText text={meta} /> : undefined}
        />
      ) : null}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-8" data-reveal>
          <HeadingTag className="display-lg">{typeof title === "string" ? <RichText text={title} /> : title}</HeadingTag>
          {lead ? (
            <p className="body-lead mt-5 max-w-2xl sm:mt-6">
              {typeof lead === "string" ? <RichText text={lead} /> : lead}
            </p>
          ) : null}
        </div>
        {action ? (
          <div className="flex pt-1 lg:col-span-4 lg:justify-end lg:pt-0" data-reveal>
            <Link href={action.href} className="btn-secondary w-full sm:w-auto lg:w-auto">
              <RichText text={action.label} />
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  facts,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  facts?: { label: string; value: string }[];
  children?: ReactNode;
  compact?: boolean;
}) {
  const factCells = facts && facts.length > 0 ? facts.slice(0, 4) : [];
  return (
    <section
      data-surface="void"
      className="bg-blueprint relative overflow-hidden border-b border-hairline bg-canvas text-ink"
    >
      {/* Architectural drafting lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute inset-y-0 left-1/4 w-px bg-white/[0.04]" />
        <div className="absolute inset-y-0 left-2/4 w-px bg-white/[0.04]" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-white/[0.04]" />
      </div>

      <div
        className={`container-page relative ${
          compact ? "pt-10 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-16" : "pt-12 pb-12 sm:pt-14 sm:pb-14 lg:pt-20 lg:pb-20 xl:pt-24 xl:pb-24"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">
            <RichText text={eyebrow} />
          </p>
          <span
            aria-hidden="true"
            className="hidden font-mono text-[0.72rem] tracking-[0.2em] text-ink-faint sm:block"
            lang="en"
            dir="ltr"
          >
            BEYO.ND · N-DIMENSIONAL
          </span>
        </div>

        <h1 className="display-page mt-6 max-w-5xl text-ink sm:mt-7">
          <RichText text={title} />
        </h1>
        <p className="body-lead mt-6 max-w-3xl sm:mt-7">
          <RichText text={intro} />
        </p>

        {children ? <div className="mt-9">{children}</div> : null}
      </div>

      {factCells.length > 0 ? (
        <div className="relative border-t border-hairline bg-canvas">
          <dl
            className={`container-page grid gap-y-0 ${
              factCells.length >= 4
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                : factCells.length === 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : factCells.length === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1"
            }`}
          >
            {factCells.map((f, i) => {
              const borderMap: Record<number, string[]> = {
                4: [
                  "border-b sm:border-r lg:border-b-0",
                  "border-b lg:border-r",
                  "border-b sm:border-r sm:border-b-0 lg:border-b-0",
                  "",
                ],
                3: [
                  "border-b sm:border-b-0 sm:border-r",
                  "border-b sm:border-b-0 sm:border-r",
                  "",
                ],
                2: ["border-b sm:border-b-0 sm:border-r", ""],
                1: [""],
              };
              const bClass = borderMap[factCells.length][i] ?? "";
              return (
                <div
                  key={f.label}
                  className={`border-hairline px-5 py-6 first:pl-0 sm:px-6 sm:py-7 lg:first:pl-0 ${bClass}`}
                >
                  <dt className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-faint">
                    <RichText text={f.label} />
                  </dt>
                  <dd className="mt-2 text-base font-semibold text-ink">
                    <RichText text={f.value} />
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      ) : null}
    </section>
  );
}

export function CalloutBand({
  title,
  body,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  surface = "void",
}: {
  title: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  surface?: "void" | "lumen";
}) {
  const lumen = surface === "lumen";
  return (
    <section
      data-surface={lumen ? "lumen" : "void"}
      className="bg-blueprint border-y border-hairline-strong bg-raised text-ink"
    >
      <div className="container-page py-14 lg:py-20">
        <div className="mb-8 flex items-center justify-between border-b border-hairline pb-4 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink-muted">
          <span lang="en" dir="ltr" className="font-mono">
            NEXT / BEYO.ND
          </span>
          <span aria-hidden="true" className="h-2 w-2 bg-accent" />
        </div>
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl" data-reveal>
            <h2 className="display-band"><RichText text={title} /></h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              <RichText text={body} />
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:shrink-0" data-reveal>
            <Link href={primaryHref} className="btn-primary w-full sm:w-auto lg:w-auto">
              <RichText text={primaryLabel} />
              <ArrowRightIcon size={16} />
            </Link>
            {secondaryLabel && secondaryHref ? (
              <Link
                href={secondaryHref}
                className="btn-secondary w-full sm:w-auto lg:w-auto"
              >
                <RichText text={secondaryLabel} />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
