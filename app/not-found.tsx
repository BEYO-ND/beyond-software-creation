import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-24 md:py-32">
      <p className="eyebrow">404</p>
      <h1 className="display-lg mt-4">Page not found.</h1>
      <p className="measure mt-6 text-ink-muted">
        The page may have moved, or the address may be incomplete. Nothing you
        were doing has been lost.
      </p>
      <nav aria-label="Recovery" className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Go home
        </Link>
        <Link href="/engineering" className="btn-secondary">
          Engineering
        </Link>
        <Link href="/industries" className="btn-secondary">
          Industries
        </Link>
      </nav>
    </section>
  );
}
