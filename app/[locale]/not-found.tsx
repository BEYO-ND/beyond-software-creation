import Link from "next/link";
import { en } from "@/lib/i18n/en";
import { si } from "@/lib/i18n/si";

export default function LocaleNotFound() {
  const enLinks = [
    { href: "/", label: en.common.backToHome },
    { href: "/engineering", label: en.nav.engineering },
    { href: "/projects", label: en.nav.projects },
    { href: "/contact", label: en.nav.contact },
  ];
  const siLinks = [
    { href: "/si", label: si.common.backToHome },
    { href: "/si/engineering", label: si.nav.engineering },
    { href: "/si/projects", label: si.nav.projects },
    { href: "/si/contact", label: si.nav.contact },
  ];

  return (
    <div className="bg-canvas py-20 text-ink lg:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-2">
        <section lang="en">
          <p className="eyebrow">404 · NOT FOUND</p>
          <h1 className="display-lg mt-4 text-ink">{en.common.notFoundTitle}</h1>
          <p className="body-lead mt-5 text-ink-muted">{en.common.notFoundBody}</p>
          <p className="mt-3 text-sm text-ink-faint">{en.common.notFoundHint}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {enLinks.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={i === 0 ? "btn-primary" : "btn-secondary"}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section lang="si" className="border-t border-hairline pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <p className="eyebrow" lang="en">404 · සොයාගත නොහැක</p>
          <p role="heading" aria-level={2} className="display-lg mt-4 text-ink">
            {si.common.notFoundTitle}
          </p>
          <p className="mt-5 text-lg leading-8 text-ink-muted">{si.common.notFoundBody}</p>
          <p className="mt-3 text-base leading-7 text-ink-faint">{si.common.notFoundHint}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {siLinks.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={i === 0 ? "btn-primary" : "btn-secondary"}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
