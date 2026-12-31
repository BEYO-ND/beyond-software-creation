"use client";

import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLockup, BrandSymbol } from "@/components/brand-logo";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MotionToggle } from "@/components/motion/motion-toggle";
import { localizeHref, stripLocale } from "@/lib/i18n/paths";
import type { Locale } from "@/lib/i18n/config";
import type { DivisionSlug } from "@/lib/data/structure";
import type { Dictionary } from "@/lib/i18n/types";

type HeaderNavCopy = Pick<
  Dictionary["nav"],
  | "philosophy"
  | "engineering"
  | "solutions"
  | "industries"
  | "projects"
  | "process"
  | "technologies"
  | "about"
  | "contact"
  | "privacy"
  | "primaryAria"
  | "mobilePrimaryAria"
  | "megaDivisionsTitle"
  | "megaExploreTitle"
  | "megaFeaturedTitle"
  | "megaFeaturedBody"
  | "megaFeaturedLink"
  | "mobileGroupPages"
  | "mobileGroupDivisions"
  | "mobileGroupMore"
>;

type HeaderCommonCopy = Pick<
  Dictionary["common"],
  | "languageLabel"
  | "englishShort"
  | "englishFull"
  | "sinhalaFull"
  | "motionToggleAriaOn"
  | "motionToggleAriaOff"
  | "openMenuAria"
  | "closeMenuAria"
  | "mobileMenuTitle"
  | "mobileMenuDescription"
  | "engineeringMenuAria"
  | "primaryCta"
>;

export function SiteHeader({
  locale,
  nav,
  common,
  divisions,
}: {
  locale: Locale;
  nav: HeaderNavCopy;
  common: HeaderCommonCopy;
  divisions: { slug: DivisionSlug; name: string }[];
}) {
  const pathname = usePathname() || "/";
  const currentPath = stripLocale(pathname).pathname;

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const megaToggleRef = useRef<HTMLButtonElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const restoreMenuFocusRef = useRef(false);
  const pendingMainFocusRef = useRef(false);

  const href = (p: string) => localizeHref(p, locale);
  const isExact = (p: string) => currentPath === p;
  const isWithin = (p: string) => currentPath === p || currentPath.startsWith(`${p}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close overlays on route change without stealing focus from the new page.
  useEffect(() => {
    setMegaOpen(false);
    restoreMenuFocusRef.current = false;
    const d = dialogRef.current;
    if (d && d.open) d.close();
    setDialogOpen(false);
    if (pendingMainFocusRef.current) {
      pendingMainFocusRef.current = false;
      requestAnimationFrame(() => {
        document.getElementById("main")?.focus({ preventScroll: true });
      });
    }
  }, [pathname]);

  // Mega menu dismissal: outside click, Escape, focus leaving header.
  useEffect(() => {
    if (!megaOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setMegaOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        megaToggleRef.current?.focus();
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as Node | null;
      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [megaOpen]);

  // Sync native <dialog> modal state.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (dialogOpen && !d.open) {
      d.showModal();
      dialogCloseRef.current?.focus();
    } else if (!dialogOpen && d.open) {
      d.close();
    }
  }, [dialogOpen]);

  const handleDialogClosed = useCallback(() => {
    setDialogOpen(false);
    if (restoreMenuFocusRef.current) {
      menuBtnRef.current?.focus();
      restoreMenuFocusRef.current = false;
    }
  }, []);

  const requestCloseDialog = () => {
    restoreMenuFocusRef.current = true;
    setDialogOpen(false);
  };

  const requestNavigateFromDialog = () => {
    restoreMenuFocusRef.current = false;
    pendingMainFocusRef.current = true;
    setDialogOpen(false);
  };

  const handleDialogKeyDown = (e: ReactKeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab") return;
    const dialog = e.currentTarget;
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (el) =>
        el.getClientRects().length > 0 &&
        getComputedStyle(el).display !== "none" &&
        getComputedStyle(el).visibility !== "hidden"
    );
    if (focusables.length === 0) {
      e.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;
    if (e.shiftKey) {
      if (!active || active === first || !dialog.contains(active)) {
        e.preventDefault();
        last.focus();
      }
    } else if (!active || active === last || !dialog.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (mq.matches) {
        restoreMenuFocusRef.current = false;
        setDialogOpen(false);
        setMegaOpen(false);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const topItems = [
    { label: nav.philosophy, path: "/philosophy" },
    { label: nav.engineering, path: "/engineering", hasMega: true },
    { label: nav.solutions, path: "/solutions" },
    { label: nav.projects, path: "/projects" },
    { label: nav.industries, path: "/industries" },
  ];

  const mobilePages = [
    { label: nav.philosophy, path: "/philosophy" },
    { label: nav.engineering, path: "/engineering" },
    { label: nav.solutions, path: "/solutions" },
    { label: nav.projects, path: "/projects" },
    { label: nav.industries, path: "/industries" },
  ];

  const mobileMore = [
    { label: nav.process, path: "/process" },
    { label: nav.technologies, path: "/technologies" },
    { label: nav.about, path: "/about" },
    { label: nav.contact, path: "/contact" },
    { label: nav.privacy, path: "/privacy" },
  ];

  const exploreLinks = [
    { label: nav.engineering, path: "/engineering" },
    { label: nav.solutions, path: "/solutions" },
    { label: nav.technologies, path: "/technologies" },
    { label: nav.process, path: "/process" },
    { label: nav.industries, path: "/industries" },
    { label: nav.about, path: "/about" },
  ];

  const navLinkBase =
    "relative inline-flex min-h-11 shrink-0 items-center whitespace-nowrap px-2.5 text-[0.85rem] font-medium transition-colors duration-150 2xl:px-3 2xl:text-[0.9rem]";

  return (
    <>
      <header
        ref={headerRef}
        data-scrolled={scrolled ? "true" : "false"}
        className="site-header"
      >
        <div className="container-page flex h-[68px] items-center justify-between gap-3 xl:h-[120px] xl:gap-4">
          {/* Official logo — untouched artwork, >=14px clear space above/below at 120px width */}
          <Link
            href={href("/")}
            className="mr-3 inline-flex shrink-0 items-center xl:mr-6"
            aria-current={currentPath === "/" ? "page" : undefined}
          >
            <span className="inline-flex xl:hidden">
              <BrandSymbol size={38} priority />
            </span>
            <span className="hidden xl:inline-flex">
              <BrandLockup width={120} priority />
            </span>
          </Link>

          {/* Desktop navigation — 1280px+ */}
          <nav aria-label={nav.primaryAria} className="hidden min-w-0 items-center xl:flex">
            {topItems.map((item) =>
              item.hasMega ? (
                <div key={item.path} className="flex items-center">
                  <Link
                    href={href(item.path)}
                    aria-current={isExact(item.path) ? "page" : undefined}
                    data-active={isWithin(item.path) ? "true" : undefined}
                    className={`${navLinkBase} ${
                      isWithin(item.path)
                        ? "text-accent"
                        : "text-ink hover:text-accent"
                    }`}
                  >
                    {item.label}
                    {isExact(item.path) ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 bottom-0.5 h-0.5 bg-accent"
                      />
                    ) : null}
                  </Link>
                  <button
                    ref={megaToggleRef}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="engineering-mega"
                    aria-label={common.engineeringMenuAria}
                    onClick={() => setMegaOpen((v) => !v)}
                    className={`ml-0.5 inline-flex h-11 w-11 items-center justify-center transition-colors duration-150 ${
                      megaOpen ? "text-accent" : "text-ink-muted hover:text-accent"
                    }`}
                  >
                    <ChevronDownIcon
                      size={16}
                      className={`transition-transform duration-150 ${megaOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
              ) : (
                <Link
                  key={item.path}
                  href={href(item.path)}
                  aria-current={isExact(item.path) ? "page" : undefined}
                  className={`${navLinkBase} ${
                    isExact(item.path)
                      ? "text-accent"
                      : "text-ink hover:text-accent"
                  }`}
                >
                  {item.label}
                  {isExact(item.path) ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-0.5 h-0.5 bg-accent"
                    />
                  ) : null}
                </Link>
              )
            )}
          </nav>

          {/* Desktop actions */}
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <LanguageSwitcher
              groupLabel={common.languageLabel}
              englishLabel={common.englishShort}
              sinhalaLabel={common.sinhalaFull}
              compact
            />
            <MotionToggle
              labelOn={common.motionToggleAriaOn}
              labelOff={common.motionToggleAriaOff}
            />
            <Link href={href("/contact")} className="btn-primary ml-1 !min-h-11 shrink-0 !px-3.5 !text-[0.75rem]">
              {common.primaryCta}
            </Link>
          </div>

          {/* Compact actions (<1280px) */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <LanguageSwitcher
              groupLabel={common.languageLabel}
              englishLabel={common.englishShort}
              sinhalaLabel={common.sinhalaFull}
              compact
            />
            <button
              ref={menuBtnRef}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={dialogOpen}
              aria-controls="mobile-nav-dialog"
              aria-label={common.openMenuAria}
              onClick={() => setDialogOpen(true)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline-strong bg-raised text-ink transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>

        {/* Mega menu (desktop) */}
        <div
          id="engineering-mega"
          ref={megaPanelRef}
          hidden={!megaOpen}
          data-surface="void"
          className="hidden border-y border-hairline-strong bg-canvas xl:block"
        >
          <div className="container-page grid grid-cols-12 gap-10 py-10 text-ink">
            <div className="col-span-7">
              <p className="eyebrow mb-5">{nav.megaDivisionsTitle}</p>
              <div className="grid grid-cols-2 gap-x-10 border-t border-hairline">
                {divisions.map((d, i) => {
                  const path = `/engineering/${d.slug}`;
                  const active = isExact(path);
                  return (
                    <Link
                      key={d.slug}
                      href={href(path)}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMegaOpen(false)}
                      className={`group flex min-h-12 items-center justify-between border-b border-hairline py-3 text-sm transition-all duration-200 ${
                        active
                          ? "text-accent"
                          : "text-ink hover:pl-1 hover:text-accent"
                      }`}
                    >
                      <span>{d.name}</span>
                      <span aria-hidden="true" className="font-mono text-xs text-ink-faint group-hover:text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="col-span-2 border-l border-hairline pl-8">
              <p className="eyebrow mb-5">{nav.megaExploreTitle}</p>
              <ul className="space-y-1">
                {exploreLinks.map((l) => (
                  <li key={l.path}>
                    <Link
                      href={href(l.path)}
                      aria-current={isExact(l.path) ? "page" : undefined}
                      onClick={() => setMegaOpen(false)}
                      className={`flex min-h-10 items-center text-sm transition-all duration-200 ${
                        isExact(l.path)
                          ? "text-accent"
                          : "text-ink-muted hover:translate-x-0.5 hover:text-accent"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-3 border-l border-hairline pl-7">
              <p className="eyebrow mb-4">{nav.megaFeaturedTitle}</p>
              <p className="text-sm leading-relaxed text-ink-muted">{nav.megaFeaturedBody}</p>
              <Link
                href={href("/projects")}
                onClick={() => setMegaOpen(false)}
                className="btn-secondary mt-6 !min-h-11 w-full !px-4"
              >
                {nav.megaFeaturedLink} →
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Accessible native modal navigation sheet (<1280px) */}
      <dialog
        id="mobile-nav-dialog"
        ref={dialogRef}
        aria-labelledby="mobile-menu-title"
        aria-describedby="mobile-menu-desc"
        className="mobile-sheet"
        onKeyDown={handleDialogKeyDown}
        onClose={handleDialogClosed}
        onCancel={(e) => {
          e.preventDefault();
          requestCloseDialog();
        }}
        onClick={(e) => {
          // Backdrop click closes the sheet (clicks inside content have target !== dialog).
          if (e.target === e.currentTarget) requestCloseDialog();
        }}
      >
        <div className="flex min-h-full flex-col bg-canvas text-ink">
          <div className="flex items-center justify-between gap-6 border-b border-hairline px-6 py-4">
            <BrandLockup width={132} alt={locale === "si" ? "BEYO.ND" : "BEYO.ND"} />
            <button
              ref={dialogCloseRef}
              type="button"
              aria-label={common.closeMenuAria}
              onClick={requestCloseDialog}
              className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-ink hover:border-accent hover:text-accent"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <div className="flex-1 px-6 py-6">
            <p id="mobile-menu-title" className="text-sm font-semibold text-ink">
              {common.mobileMenuTitle}
            </p>
            <p id="mobile-menu-desc" className="mt-1 text-xs leading-relaxed text-ink-faint">
              {common.mobileMenuDescription}
            </p>

            <nav aria-label={nav.mobilePrimaryAria} className="mt-6 space-y-7">
              <div>
                <p className="eyebrow mb-2">{nav.mobileGroupPages}</p>
                <ul className="divide-y divide-hairline border-y border-hairline">
                  {mobilePages.map((l) => (
                    <li key={l.path}>
                      <Link
                        href={href(l.path)}
                        aria-current={isExact(l.path) ? "page" : undefined}
                        onClick={requestNavigateFromDialog}
                        className={`flex min-h-[52px] items-center justify-between py-2 text-base font-medium ${
                          isExact(l.path) ? "text-accent" : "text-ink"
                        }`}
                      >
                        <span>{l.label}</span>
                        <span aria-hidden="true" className="text-ink-faint">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="eyebrow mb-2">{nav.mobileGroupDivisions}</p>
                <ul className="grid grid-cols-1 gap-0.5">
                  {divisions.map((d) => {
                    const path = `/engineering/${d.slug}`;
                    return (
                      <li key={d.slug}>
                        <Link
                          href={href(path)}
                          aria-current={isExact(path) ? "page" : undefined}
                          onClick={requestNavigateFromDialog}
                          className={`flex min-h-11 items-center py-2 text-sm ${
                            isExact(path) ? "text-accent" : "text-ink"
                          }`}
                        >
                          {d.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <p className="eyebrow mb-2">{nav.mobileGroupMore}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {mobileMore.map((l) => (
                    <li key={l.path}>
                      <Link
                        href={href(l.path)}
                        aria-current={isExact(l.path) ? "page" : undefined}
                        onClick={requestNavigateFromDialog}
                        className={`flex min-h-11 items-center text-sm ${
                          isExact(l.path) ? "text-accent" : "text-ink-muted"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-6 py-5">
            <LanguageSwitcher
              groupLabel={common.languageLabel}
              englishLabel={common.englishFull}
              sinhalaLabel={common.sinhalaFull}
            />
            <MotionToggle
              labelOn={common.motionToggleAriaOn}
              labelOff={common.motionToggleAriaOff}
            />
          </div>

          <div className="px-6 pb-7">
            <Link
              href={href("/contact")}
              onClick={requestNavigateFromDialog}
              className="btn-primary w-full"
            >
              {common.primaryCta}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
