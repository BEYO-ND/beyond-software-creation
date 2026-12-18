import Link from "next/link";
import { companyName, primaryNav, siteName } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[2fr_1fr] md:py-16">
        <div>
          <p className="font-display text-lg tracking-tight">{siteName}</p>
          <p className="measure mt-3 text-sm text-ink-muted">
            Advanced software engineering for complex business problems.
            {" "}
            {companyName}.
          </p>
          <p className="mt-6 font-mono text-xs text-ink-faint">
            Sri Lanka · International
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-hairline">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-ink-faint">
          <p>
            © {year} {companyName}. All rights reserved.
          </p>
          <p>BEYO.ND – N-DIMENSIONAL</p>
        </div>
      </div>
    </footer>
  );
}
