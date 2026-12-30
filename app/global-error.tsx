"use client";

export default function GlobalError({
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
    <html lang="en">
      <body
        style={{
          backgroundColor: "#0d0d0c",
          color: "#f4f3ef",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          margin: 0,
        }}
      >
        <main style={{ maxWidth: 960, margin: "0 auto", padding: "80px 24px" }}>
          <section lang="en">
            <p style={{ fontSize: 12, color: "#5fe6d9", fontFamily: "ui-monospace, monospace" }}>
              BEYO.ND · ERROR
            </p>
            <h1 style={{ fontSize: 40, lineHeight: 1.15, marginTop: 16 }}>
              Something interrupted this page.
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: "#c8c6bf", marginTop: 16 }}>
              An unexpected error occurred while rendering. You can retry safely or return to the home page.
            </p>
            {error.digest ? (
              <p style={{ fontFamily: "ui-monospace, monospace", fontSize: 12, color: "#9c9a92", marginTop: 12 }}>
                Digest: {error.digest}
              </p>
            ) : null}
          </section>

          <section lang="si" style={{ marginTop: 28 }}>
            <p role="heading" aria-level={2} style={{ fontSize: 24, lineHeight: 1.4, fontWeight: 600, fontFamily: "'Noto Sans Sinhala', system-ui, sans-serif" }}>
              පිටුව පූරණය කිරීමේදී දෝෂයක් සිදුවිය.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#c8c6bf", marginTop: 8 }}>
              කරුණාකර නැවත උත්සාහ කරන්න හෝ මුල් පිටුවට ආපසු යන්න.
            </p>
          </section>

          <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <button
              type="button"
              lang="en"
              onClick={handleRetry}
              style={{
                minHeight: 48,
                padding: "12px 24px",
                backgroundColor: "#f4f3ef",
                color: "#0d0d0c",
                border: "1px solid #f4f3ef",
                borderRadius: 0,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <button
              type="button"
              lang="si"
              onClick={handleRetry}
              style={{
                minHeight: 48,
                padding: "12px 24px",
                backgroundColor: "transparent",
                color: "#f4f3ef",
                border: "1px solid rgba(244,243,239,0.45)",
                borderRadius: 0,
                fontFamily: "'Noto Sans Sinhala', system-ui, sans-serif",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              නැවත උත්සාහ කරන්න
            </button>
            <a
              href="/"
              lang="en"
              style={{
                minHeight: 48,
                display: "inline-flex",
                alignItems: "center",
                padding: "12px 24px",
                border: "1px solid rgba(244,243,239,0.45)",
                borderRadius: 0,
                color: "#f4f3ef",
                textDecoration: "none",
              }}
            >
              Home
            </a>
            <a
              href="/si"
              lang="si"
              style={{
                minHeight: 48,
                display: "inline-flex",
                alignItems: "center",
                padding: "12px 24px",
                border: "1px solid rgba(244,243,239,0.45)",
                borderRadius: 0,
                color: "#f4f3ef",
                fontFamily: "'Noto Sans Sinhala', system-ui, sans-serif",
                textDecoration: "none",
              }}
            >
              මුල් පිටුව
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
