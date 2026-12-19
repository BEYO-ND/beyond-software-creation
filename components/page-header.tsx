type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
};

export function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="dimension-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="container-page relative py-20 md:py-28">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="display-lg mt-6 max-w-4xl">{title}</h1>
        {intro ? (
          <p className="measure mt-7 text-lg text-ink-muted">{intro}</p>
        ) : null}
      </div>
    </section>
  );
}
