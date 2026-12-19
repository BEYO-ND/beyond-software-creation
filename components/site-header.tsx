import Link from "next/link";
import { primaryNav, siteName } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="z-header sticky top-0 border-b border-hairline bg-canvas/80 backdrop-blur-md">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${siteName} home`}
          className="flex items-baseline gap-3"
        >
          {/* Text wordmark placeholder: the official logo will replace this. */}
          <span className="font-display text-lg font-medium tracking-tight text-ink">
            {siteName}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint sm:inline">
            N-Dimensional
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <span aria-hidden="true" className="h-4 w-px bg-hairline" />
          <Link href="/engineering" className="link-arrow">
            Start with engineering <span aria-hidden="true">→</span>
          </Link>
        </div>

        <details className="group relative lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-hairline-strong px-3 text-sm text-ink">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-64 rounded-xl border border-hairline bg-raised p-2 shadow-2xl"
          >
            <ul className="flex flex-col">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center rounded-md px-3 text-sm text-ink-muted hover:bg-glass hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="mt-1 border-t border-hairline pt-1">
                <Link
                  href="/engineering"
                  className="flex min-h-11 items-center rounded-md px-3 text-sm text-accent"
                >
                  Start with engineering
                </Link>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
