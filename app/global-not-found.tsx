import Link from "next/link";
import "./globals.css";

import { getSiteUrl } from "@/lib/config";

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "404 — Not Found | BEYO.ND",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "#0d0d0c", color: "#f4f3ef", margin: 0 }}>
        <main style={{ maxWidth: 1120, margin: "0 auto", padding: "72px 24px" }}>
          <div style={{ display: "grid", gap: 48 }} className="lg:grid-cols-2">
            <section lang="en">
              <p
                style={{
                  fontFamily: "ui-monospace, monospace",
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#5fe6d9",
                }}
              >
                BEYO.ND · 404
              </p>
              <h1
                className="display-page"
                style={{ marginTop: 20 }}
              >
                This dimension does not exist.
              </h1>
              <p style={{ marginTop: 20, fontSize: 18, lineHeight: 1.7, color: "#c8c6bf" }}>
                The page you requested could not be found. It may have moved, or the address may be incomplete. Choose a verified destination below.
              </p>
              <nav aria-label="English navigation" style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link href="/" className="btn-primary">Back to home</Link>
                <Link href="/engineering" className="btn-secondary">Engineering</Link>
                <Link href="/projects" className="btn-secondary">Projects</Link>
                <Link href="/contact" className="btn-secondary">Contact</Link>
              </nav>
            </section>

            <section lang="si" style={{ borderTop: "1px solid rgba(244,243,239,0.2)", paddingTop: 36 }}>
              <p
                lang="en"
                style={{
                  fontFamily: "ui-monospace, monospace",
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  color: "#5fe6d9",
                }}
              >
                BEYO.ND · 404 · සිංහල
              </p>
              <p role="heading" aria-level={2} style={{ marginTop: 20, fontSize: 28, lineHeight: 1.4, fontWeight: 600 }}>
                මෙම පිටුව සොයාගත නොහැක.
              </p>
              <p style={{ marginTop: 16, fontSize: 17, lineHeight: 1.8, color: "#c8c6bf" }}>
                ඔබ ඉල්ලා සිටින පිටුව සොයාගත නොහැකිය. කරුණාකර පහත සබැඳි භාවිත කරන්න.
              </p>
              <nav aria-label="Sinhala navigation" style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link href="/si" className="btn-primary">මුල් පිටුවට</Link>
                <Link href="/si/engineering" className="btn-secondary">ඉංජිනේරු විද්‍යාව</Link>
                <Link href="/si/contact" className="btn-secondary">සම්බන්ධ වන්න</Link>
              </nav>
            </section>
          </div>
        </main>
      </body>
    </html>
  );
}
