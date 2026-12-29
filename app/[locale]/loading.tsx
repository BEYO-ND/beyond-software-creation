import { en } from "@/lib/i18n/en";
import { si } from "@/lib/i18n/si";

export default function LocaleLoading() {
  return (
    <div className="bg-canvas py-24 text-ink" role="status" aria-live="polite" aria-busy="true">
      <div className="container-page">
        <p className="sr-only">
          <span lang="en">{en.common.loadingLabel}</span> ·{" "}
          <span lang="si">{si.common.loadingLabel}</span>
        </p>
        <div aria-hidden="true" className="max-w-3xl space-y-5">
          <div className="h-3 w-40 bg-elevated" />
          <div className="h-12 w-full max-w-xl bg-elevated" />
          <div className="h-12 w-3/4 bg-elevated" />
          <div className="mt-8 h-4 w-full bg-raised" />
          <div className="h-4 w-5/6 bg-raised" />
          <div className="mt-10 flex gap-4">
            <div className="h-12 w-40 bg-elevated" />
            <div className="h-12 w-36 bg-raised" />
          </div>
        </div>
      </div>
    </div>
  );
}
