import Link from "next/link";
import { primaryNav, siteName } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="z-header sticky top-0 border-b border-hairline bg-canvas/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${siteName} home`}
          className="font-display text-lg font-medium tracking-tight text-ink"
        >
          {/* Text wordmark placeholder: the official logo will replace this. */}
          {siteName}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/engineering" className="btn-secondary text-sm">
            Start with engineering
          </Link>
        </div>

        <details className="group relative lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-hairline-strong px-3 text-sm text-ink">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-60 rounded-lg border border-hairline bg-raised p-2 shadow-2xl"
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
