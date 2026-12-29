import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "BEYO.ND — N-DIMENSIONAL · Software beyond dimensions.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const logoPath = path.join(process.cwd(), "public", "brand", "beyond-lockup.png");
  const logoData = fs.readFileSync(logoPath).toString("base64");
  const logoSrc = `data:image/png;base64,${logoData}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0d0d0c",
          padding: "64px 76px",
          fontFamily: "sans-serif",
          color: "#f4f3ef",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Official lockup (580x440 ratio = 1.318) with generous clear space on Void */}
          <div style={{ display: "flex", padding: "28px", backgroundColor: "#0d0d0c" }}>
            <img src={logoSrc} width={158} height={120} alt="BEYO.ND" />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.22em",
              color: "#5fe6d9",
              textTransform: "uppercase",
            }}
          >
            N-DIMENSIONAL
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 12 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            Software beyond
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.08, color: "#5fe6d9", letterSpacing: "-0.02em" }}>
            dimensions.
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#c8c6bf", marginTop: 24 }}>
            Enterprise engineering across eight connected divisions · Sri Lanka &amp; international
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
            fontSize: 18,
            letterSpacing: "0.14em",
            color: "#9c9a92",
          }}
        >
          <div style={{ display: "flex" }}>THE LIVING ENGINEERING ECOSYSTEM</div>
          <div style={{ display: "flex" }}>EN / සිංහල</div>
        </div>
      </div>
    ),
    size
  );
}
