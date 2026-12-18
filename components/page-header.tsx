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
      <div className="container-page relative py-16 md:py-24">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="display-lg mt-4 max-w-4xl">{title}</h1>
        {intro ? (
          <p className="measure mt-6 text-lg text-ink-muted">{intro}</p>
        ) : null}
      </div>
    </section>
  );
}
