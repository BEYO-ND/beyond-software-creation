"use client";

import Link from "next/link";

// Minimal inline copy so this error boundary never pulls full dictionaries into client JS.
const COPY = {
  en: {
    eyebrow: "SYSTEM RECOVERY",
    title: "Something interrupted this page.",
    body: "An unexpected rendering error occurred. Your enquiry drafts are never sent without your action, and you can safely retry loading this page.",
    retry: "Try again",
    home: "Back to home",
    digest: "Error reference",
  },
  si: {
    title: "පිටුව පූරණය කිරීමේදී දෝෂයක් සිදුවිය.",
    body: "පිටුව පූරණය කිරීමේදී අනපේක්ෂිත දෝෂයක් සිදුවිය. කරුණාකර නැවත උත්සාහ කරන්න හෝ මුල් පිටුවට ආපසු යන්න.",
    home: "මුල් පිටුවට ආපසු යන්න",
  },
};

export default function LocaleError({
  error,
  reset,
  retry,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  retry?: () => void;
}) {
  const handleRetry = () => {
    if (retry) retry();
    else reset();
  };

  return (
    <div className="bg-canvas py-20 text-ink lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <section lang="en">
          <p className="eyebrow">{COPY.en.eyebrow}</p>
          <h1 className="display-lg mt-4 text-ink">{COPY.en.title}</h1>
          <p className="body-lead mt-5 text-ink-muted">{COPY.en.body}</p>
          {error.digest ? (
            <p className="mt-4 font-mono text-xs text-ink-faint">
              {COPY.en.digest}: {error.digest}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={handleRetry} className="btn-primary">
              {COPY.en.retry}
            </button>
            <Link href="/" className="btn-secondary">
              {COPY.en.home}
            </Link>
          </div>
        </section>

        <section
          lang="si"
          className="border-t border-hairline pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
        >
          <p className="eyebrow" lang="en">RECOVERY</p>
          <p role="heading" aria-level={2} className="display-lg mt-4 text-ink">
            {COPY.si.title}
          </p>
          <p className="mt-5 text-lg leading-8 text-ink-muted">{COPY.si.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/si" className="btn-secondary">
              {COPY.si.home}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
