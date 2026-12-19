import Link from "next/link";
import { companyName, divisions, primaryNav, siteName } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-hairline">
      <div className="container-page py-14 md:py-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg tracking-tight">{siteName}</p>
            <p className="mt-3 text-sm text-ink-muted">
              Advanced software engineering for complex business problems.{" "}
              {companyName}.
            </p>
            <p className="mt-6 font-mono text-xs text-ink-faint">
              Sri Lanka · International
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-10 text-sm sm:gap-16"
          >
            <div>
              <h2 className="eyebrow">Explore</h2>
              <ul className="mt-5 space-y-3">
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
            </div>
            <div>
              <h2 className="eyebrow">Divisions</h2>
              <ul className="mt-5 space-y-3">
                {divisions.slice(0, 4).map((division) => (
                  <li key={division.slug}>
                    <Link
                      href={`/engineering/${division.slug}`}
                      className="text-ink-muted transition-colors hover:text-ink"
                    >
                      {division.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-ink-faint">
          <p>
            © {year} {companyName}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.2em]">
            BEYO.ND – N-DIMENSIONAL
          </p>
        </div>
      </div>
    </footer>
  );
}
