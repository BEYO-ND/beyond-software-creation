import { useId } from "react";
import type { ProjectSlug } from "@/lib/data/structure";

/**
 * Original inline SVG architecture schematics for the four real projects.
 * Pure server-rendered vector geometry — zero images, zero JS, crisp at every DPR.
 * Marker IDs are scoped with useId() so repeating a diagram never duplicates DOM IDs.
 */
export function ProjectDiagram({
  slug,
  label,
  className = "",
}: {
  slug: ProjectSlug;
  label: string;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const markerId = `arrow-${slug}-${uid}`;
  const arrowUrl = `url(#${markerId})`;

  return (
    <svg
      viewBox="0 0 640 360"
      className={`block h-auto w-full ${className}`}
      role="img"
      aria-label={label}
      lang="en"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="#5fe6d9" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="639" height="359" fill="#0d0d0c" stroke="rgba(244,243,239,0.24)" />
      {/* Subtle grid */}
      <g stroke="rgba(244,243,239,0.05)" strokeWidth="1">
        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <line key={`vx-${x}`} x1={x} y1="16" x2={x} y2="344" />
        ))}
        {[60, 120, 180, 240, 300].map((y) => (
          <line key={`hy-${y}`} x1="16" y1={y} x2="624" y2={y} />
        ))}
      </g>

      {slug === "beyonder" ? (
        <g fontFamily="ui-monospace, monospace">
          {/* Fibonacci shells */}
          {[88, 72, 56, 40, 26].map((r, i) => (
            <circle
              key={r}
              cx="140"
              cy="176"
              r={r}
              fill={i === 4 ? "rgba(195,184,255,0.22)" : "none"}
              stroke={i % 2 === 0 ? "#5fe6d9" : "#c3b8ff"}
              strokeOpacity={0.4 + i * 0.12}
              strokeDasharray={i < 2 ? "4 4" : undefined}
            />
          ))}
          <text x="92" y="180" fill="#f4f3ef" fontSize="12" fontWeight="bold">C++ Core</text>
          <text x="60" y="294" fill="#c8c6bf" fontSize="12">Hebbian · Memory</text>

          {/* Arrows */}
          <line x1="234" y1="176" x2="288" y2="176" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />
          <line x1="432" y1="176" x2="486" y2="176" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />

          {/* Conscious layer */}
          <rect x="292" y="118" width="136" height="116" fill="#141413" stroke="#c3b8ff" strokeWidth="1.4" />
          <text x="308" y="146" fill="#c3b8ff" fontSize="12">CONSCIOUS</text>
          <text x="308" y="166" fill="#f4f3ef" fontSize="13" fontWeight="bold">Layer + Pulse</text>
          <line x1="308" y1="178" x2="412" y2="178" stroke="rgba(244,243,239,0.2)" />
          <text x="308" y="200" fill="#c8c6bf" fontSize="12">Phase 1–9 ✓</text>
          <text x="308" y="220" fill="#c8c6bf" fontSize="12">WS / HTTP</text>

          {/* Observatory */}
          <rect x="490" y="96" width="126" height="160" fill="#141413" stroke="#5fe6d9" strokeWidth="1.2" />
          <text x="502" y="122" fill="#8cf2e8" fontSize="12">OBSERVATORY</text>
          <polygon points="553,142 586,160 553,178 520,160" fill="none" stroke="#5fe6d9" strokeWidth="1.2" />
          <polygon points="520,176 553,194 586,176" fill="none" stroke="#c3b8ff" strokeWidth="1.2" />
          <text x="500" y="222" fill="#c8c6bf" fontSize="12">3D field view</text>
          <text x="500" y="242" fill="#c8c6bf" fontSize="12">Browser view</text>

          <text x="24" y="334" fill="#c8c6bf" fontSize="12">R&amp;D RESEARCH PROTOTYPE — NOT A COMMERCIAL PRODUCT</text>
        </g>
      ) : null}

      {slug === "beyond-security" ? (
        <g fontFamily="ui-monospace, monospace">
          <rect x="24" y="96" width="124" height="164" fill="#141413" stroke="rgba(244,243,239,0.3)" />
          <text x="38" y="124" fill="#f4f3ef" fontSize="12" fontWeight="bold">Admin UI</text>
          <text x="38" y="146" fill="#c8c6bf" fontSize="12">React+Vite</text>
          <rect x="38" y="166" width="96" height="26" fill="#1c1c1a" stroke="#f5b74e" strokeWidth="0.8" />
          <text x="45" y="184" fill="#f5b74e" fontSize="12">PROTOTYPE</text>
          <text x="38" y="226" fill="#c8c6bf" fontSize="12">Ops console</text>

          <line x1="152" y1="178" x2="202" y2="178" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />

          <rect x="206" y="56" width="228" height="248" fill="#141413" stroke="#5fe6d9" strokeWidth="1.3" />
          <text x="222" y="84" fill="#8cf2e8" fontSize="12" fontWeight="bold">FastAPI · Python</text>
          {[
            { y: 102, label: "Session & auth" },
            { y: 148, label: "Policy modules" },
            { y: 194, label: "Audit pipeline" },
          ].map((m) => (
            <g key={m.y}>
              <rect x="222" y={m.y} width="196" height="34" fill="#1c1c1a" stroke="rgba(244,243,239,0.22)" />
              <text x="234" y={m.y + 22} fill="#f4f3ef" fontSize="12">{m.label}</text>
            </g>
          ))}
          <text x="222" y="272" fill="#c8c6bf" fontSize="12">SQLAlchemy ORM</text>

          <line x1="438" y1="178" x2="488" y2="178" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />

          {/* DB */}
          <ellipse cx="556" cy="136" rx="44" ry="14" fill="#1c1c1a" stroke="#c3b8ff" strokeWidth="1.3" />
          <path d="M512 136 v84 a44 14 0 0 0 88 0 v-84" fill="#1c1c1a" stroke="#c3b8ff" strokeWidth="1.3" />
          <text x="556" y="184" textAnchor="middle" fill="#f4f3ef" fontSize="12">SQLite /</text>
          <text x="556" y="202" textAnchor="middle" fill="#f4f3ef" fontSize="12">Postgres</text>

          <text x="24" y="334" fill="#f5b74e" fontSize="12">INTERNAL PROTOTYPE — INCOMPLETE WORKFLOWS (SEE CAVEAT)</text>
        </g>
      ) : null}

      {slug === "hospitality-erp" ? (
        <g fontFamily="ui-monospace, monospace">
          <rect x="24" y="70" width="120" height="220" fill="#141413" stroke="rgba(244,243,239,0.3)" />
          <text x="38" y="98" fill="#f4f3ef" fontSize="12" fontWeight="bold">React 18</text>
          <text x="38" y="120" fill="#c8c6bf" fontSize="12">TypeScript</text>
          {[
            { y: 140, t: "Front desk" },
            { y: 176, t: "F&B / POS" },
            { y: 212, t: "Finance" },
          ].map((m) => (
            <g key={m.y}>
              <rect x="38" y={m.y} width="94" height="26" fill="#1c1c1a" stroke="rgba(95,230,217,0.4)" />
              <text x="44" y={m.y + 18} fill="#c8c6bf" fontSize="12">{m.t}</text>
            </g>
          ))}

          <line x1="148" y1="180" x2="192" y2="180" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />

          <rect x="196" y="70" width="164" height="220" fill="#141413" stroke="#5fe6d9" strokeWidth="1.3" />
          <text x="210" y="98" fill="#8cf2e8" fontSize="12" fontWeight="bold">FastAPI async</text>
          <rect x="210" y="114" width="136" height="28" fill="#1c1c1a" stroke="#5fe6d9" strokeWidth="0.8" />
          <text x="218" y="133" fill="#f4f3ef" fontSize="12">JWT rotation</text>
          <rect x="210" y="150" width="136" height="28" fill="#1c1c1a" stroke="rgba(244,243,239,0.2)" />
          <text x="218" y="169" fill="#f4f3ef" fontSize="12">Tenant context</text>
          <rect x="210" y="186" width="136" height="28" fill="#1c1c1a" stroke="rgba(244,243,239,0.2)" />
          <text x="218" y="205" fill="#f4f3ef" fontSize="12">Idempotency</text>
          <text x="210" y="240" fill="#c8c6bf" fontSize="12">SQLAlchemy 2</text>
          <text x="210" y="262" fill="#c8c6bf" fontSize="12">scrypt hashes</text>

          <line x1="364" y1="180" x2="408" y2="180" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />

          {/* Postgres RLS block */}
          <rect x="412" y="70" width="204" height="142" fill="#141413" stroke="#c3b8ff" strokeWidth="1.4" />
          <text x="426" y="96" fill="#c3b8ff" fontSize="12" fontWeight="bold">PostgreSQL 16 · RLS</text>
          <g stroke="rgba(195,184,255,0.35)" fill="none">
            <rect x="424" y="110" width="58" height="30" />
            <rect x="485" y="110" width="58" height="30" />
            <rect x="546" y="110" width="58" height="30" />
            <line x1="482" y1="125" x2="485" y2="125" stroke="#c3b8ff" />
            <line x1="543" y1="125" x2="546" y2="125" stroke="#c3b8ff" />
          </g>
          <text x="453" y="129" textAnchor="middle" fill="#f4f3ef" fontSize="12">tenant</text>
          <text x="514" y="129" textAnchor="middle" fill="#f4f3ef" fontSize="12">tid,id</text>
          <text x="575" y="129" textAnchor="middle" fill="#f4f3ef" fontSize="12">FK</text>
          <text x="426" y="168" fill="#c8c6bf" fontSize="12">Tenant isolation</text>
          <text x="426" y="190" fill="#c8c6bf" fontSize="12">P0 foundation</text>

          {/* Async worker lane */}
          <rect x="412" y="228" width="204" height="62" fill="#141413" stroke="#f5b74e" strokeWidth="1" />
          <text x="426" y="252" fill="#f5b74e" fontSize="12">Celery · Redis</text>
          <text x="426" y="274" fill="#c8c6bf" fontSize="12">Jobs &amp; retries</text>

          <text x="24" y="334" fill="#8cf2e8" fontSize="12">INDEPENDENT PRODUCT BUILD — MULTI-TENANT ARCHITECTURE</text>
        </g>
      ) : null}

      {slug === "beyon-ed" ? (
        <g fontFamily="ui-monospace, monospace">
          <rect x="24" y="76" width="168" height="204" fill="#141413" stroke="#5fe6d9" strokeWidth="1.3" />
          <text x="38" y="104" fill="#8cf2e8" fontSize="12" fontWeight="bold">TipTap 2 Editor</text>
          {[124, 142, 160, 196, 214].map((y, i) => (
            <line key={y} x1="38" y1={y} x2={i === 2 ? 150 : 176} y2={y} stroke="rgba(244,243,239,0.35)" strokeWidth="2" />
          ))}
          <rect x="38" y="230" width="96" height="28" fill="#1c1c1a" stroke="#c3b8ff" strokeWidth="0.8" />
          <text x="45" y="249" fill="#c3b8ff" fontSize="12">Math / STEM</text>

          <line x1="196" y1="178" x2="238" y2="178" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />

          <rect x="242" y="76" width="200" height="204" fill="#141413" stroke="rgba(244,243,239,0.3)" />
          <text x="256" y="104" fill="#f4f3ef" fontSize="12" fontWeight="bold">Doc pipeline</text>
          {[
            { y: 122, t: "paginate.ts" },
            { y: 158, t: "numbering.ts" },
            { y: 194, t: "citations.ts" },
            { y: 230, t: "exporters.ts" },
          ].map((m) => (
            <g key={m.t}>
              <rect x="256" y={m.y} width="172" height="26" fill="#1c1c1a" stroke="rgba(95,230,217,0.3)" />
              <text x="268" y={m.y + 18} fill="#f4f3ef" fontSize="12">{m.t}</text>
            </g>
          ))}

          <line x1="446" y1="146" x2="490" y2="146" stroke="#5fe6d9" strokeWidth="1.4" markerEnd={arrowUrl} />
          <line x1="446" y1="214" x2="490" y2="214" stroke="#c3b8ff" strokeWidth="1.4" markerEnd={arrowUrl} />

          <rect x="494" y="100" width="122" height="86" fill="#1c1c1a" stroke="#5fe6d9" strokeWidth="1.2" />
          <text x="504" y="132" fill="#f4f3ef" fontSize="12" fontWeight="bold">.docx export</text>
          <text x="504" y="156" fill="#c8c6bf" fontSize="12">docx 9 lib</text>

          <rect x="494" y="204" width="122" height="56" fill="#1c1c1a" stroke="#c3b8ff" strokeWidth="1" />
          <text x="504" y="228" fill="#f4f3ef" fontSize="12">libSQL</text>
          <text x="504" y="248" fill="#c8c6bf" fontSize="12">Local store</text>

          <text x="24" y="334" fill="#c8c6bf" fontSize="12">IN DEVELOPMENT — EDUCATIONAL DOCUMENT AUTHORING TOOL</text>
        </g>
      ) : null}
    </svg>
  );
}
