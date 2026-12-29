/**
 * Locale-independent structural data: slugs (which never change between
 * languages), capability -> division mappings, technology identifiers
 * (Latin product names stay Latin per Sinhala content rules) and ordered keys.
 * All human-readable copy lives in lib/i18n/en.ts and lib/i18n/si.ts.
 */
import type { Locale } from "@/lib/i18n/config";

export const divisionSlugs = [
  "enterprise-platforms",
  "digital-products",
  "intelligence-automation",
  "cloud-infrastructure",
  "data-connected-systems",
  "integration-engineering",
  "cybersecurity",
  "research-emerging-technology",
] as const;
export type DivisionSlug = (typeof divisionSlugs)[number];

export const industrySlugs = [
  "hospitality-tourism",
  "healthcare",
  "manufacturing",
  "logistics-supply-chain",
  "retail-ecommerce",
  "finance",
  "professional-services",
  "education-research",
  "agriculture-agritech",
  "construction-real-estate",
  "industrial-operations",
  "technology-intensive",
] as const;
export type IndustrySlug = (typeof industrySlugs)[number];

/** Honest industry -> relevant divisions mapping (capability alignment, not client claims). */
export const industryDivisionMap: Record<IndustrySlug, DivisionSlug[]> = {
  "hospitality-tourism": [
    "enterprise-platforms",
    "digital-products",
    "integration-engineering",
  ],
  healthcare: ["enterprise-platforms", "cybersecurity", "intelligence-automation"],
  manufacturing: ["data-connected-systems", "integration-engineering", "enterprise-platforms"],
  "logistics-supply-chain": [
    "integration-engineering",
    "data-connected-systems",
    "digital-products",
  ],
  "retail-ecommerce": ["digital-products", "integration-engineering", "data-connected-systems"],
  finance: ["enterprise-platforms", "cybersecurity", "integration-engineering"],
  "professional-services": ["digital-products", "intelligence-automation", "enterprise-platforms"],
  "education-research": [
    "digital-products",
    "intelligence-automation",
    "data-connected-systems",
  ],
  "agriculture-agritech": ["data-connected-systems", "digital-products", "cloud-infrastructure"],
  "construction-real-estate": ["enterprise-platforms", "data-connected-systems", "digital-products"],
  "industrial-operations": [
    "data-connected-systems",
    "cybersecurity",
    "integration-engineering",
  ],
  "technology-intensive": [
    "research-emerging-technology",
    "intelligence-automation",
    "cloud-infrastructure",
  ],
};

/** The 9 capability domains required by the flagship narrative. */
export const capabilitySlugs = [
  "enterprise-software",
  "web-applications",
  "mobile-applications",
  "artificial-intelligence",
  "cloud-solutions",
  "business-automation",
  "systems-integration",
  "data-platforms",
  "custom-software-engineering",
] as const;
export type CapabilitySlug = (typeof capabilitySlugs)[number];

export const capabilityDivisionMap: Record<CapabilitySlug, DivisionSlug[]> = {
  "enterprise-software": ["enterprise-platforms", "integration-engineering"],
  "web-applications": ["digital-products", "enterprise-platforms"],
  "mobile-applications": ["digital-products"],
  "artificial-intelligence": ["intelligence-automation", "research-emerging-technology"],
  "cloud-solutions": ["cloud-infrastructure"],
  "business-automation": ["intelligence-automation", "integration-engineering"],
  "systems-integration": ["integration-engineering", "data-connected-systems"],
  "data-platforms": ["data-connected-systems", "cloud-infrastructure"],
  "custom-software-engineering": [
    "enterprise-platforms",
    "digital-products",
    "research-emerging-technology",
  ],
};

export const lifecycleSlugs = [
  "discovery",
  "research",
  "strategy",
  "architecture",
  "design",
  "engineering",
  "testing",
  "deployment",
  "continuous-improvement",
] as const;
export type LifecycleSlug = (typeof lifecycleSlugs)[number];

/** Feedback arcs: source stage loops back to target stage (interconnected, not linear-only). */
export const lifecycleFeedbackLinks: {
  from: LifecycleSlug;
  to: LifecycleSlug;
  reasonKey: "researchInformsDiscovery" | "testingReturnsToEngineering" | "operationsFeedImprovement" | "improvementRenewsDiscovery";
}[] = [
  { from: "research", to: "discovery", reasonKey: "researchInformsDiscovery" },
  { from: "testing", to: "engineering", reasonKey: "testingReturnsToEngineering" },
  { from: "deployment", to: "continuous-improvement", reasonKey: "operationsFeedImprovement" },
  {
    from: "continuous-improvement",
    to: "discovery",
    reasonKey: "improvementRenewsDiscovery",
  },
];

export const technologyLayerSlugs = [
  "experience",
  "application",
  "intelligence",
  "data",
  "cloud",
  "security-quality",
] as const;
export type TechnologyLayerSlug = (typeof technologyLayerSlugs)[number];

export const technologyLayers: {
  slug: TechnologyLayerSlug;
  technologies: string[];
}[] = [
  {
    slug: "experience",
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native / Expo",
      "Tailwind CSS",
      "Vite",
      "TipTap",
      "SVG & Canvas 2D",
    ],
  },
  {
    slug: "application",
    technologies: [
      "Python 3.12",
      "FastAPI",
      "Node.js",
      "REST / OpenAPI",
      "WebSocket",
      "Webhooks",
      "SQLAlchemy 2 (async)",
      "Pydantic",
    ],
  },
  {
    slug: "intelligence",
    technologies: [
      "Language models",
      "Embeddings / pgvector",
      "Document parsers",
      "Evaluation platforms",
      "Policy engines",
      "Human review queues",
    ],
  },
  {
    slug: "data",
    technologies: [
      "PostgreSQL 16",
      "SQLite / libSQL",
      "Redis",
      "Celery",
      "Message queues",
      "MQTT",
      "Time-series stores",
    ],
  },
  {
    slug: "cloud",
    technologies: [
      "AWS",
      "Cloudflare",
      "Docker",
      "Docker Compose",
      "Terraform / OpenTofu",
      "GitHub Actions",
      "OpenTelemetry",
      "Grafana",
    ],
  },
  {
    slug: "security-quality",
    technologies: [
      "OWASP ASVS",
      "Semgrep",
      "Trivy",
      "OWASP ZAP",
      "Scrypt / OAuth2 / JWT",
      "PostgreSQL RLS",
      "pytest",
      "Vitest",
      "Playwright",
    ],
  },
];

export const projectSlugs = [
  "beyonder",
  "beyond-security",
  "hospitality-erp",
  "beyon-ed",
] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export type ProjectStatusKey =
  | "researchPrototype"
  | "internalPrototype"
  | "productBuild"
  | "inDevelopment";

export const projectsMeta: {
  slug: ProjectSlug;
  name: string;
  statusKey: ProjectStatusKey;
  technologies: string[];
  divisionSlugs: DivisionSlug[];
  industrySlugs: IndustrySlug[];
  categoryColor: "teal" | "violet" | "amber" | "blue";
}[] = [
  {
    slug: "beyonder",
    name: "BEYONDER",
    statusKey: "researchPrototype",
    technologies: [
      "C++",
      "CMake",
      "Python",
      "WebSocket",
      "HTTP bridge",
      "Browser 3D Observatory",
    ],
    divisionSlugs: ["research-emerging-technology", "intelligence-automation"],
    industrySlugs: ["education-research", "technology-intensive"],
    categoryColor: "violet",
  },
  {
    slug: "beyond-security",
    name: "Beyond Security",
    statusKey: "internalPrototype",
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL / SQLite",
      "React",
      "Vite",
    ],
    divisionSlugs: ["cybersecurity", "enterprise-platforms"],
    industrySlugs: ["technology-intensive", "finance"],
    categoryColor: "amber",
  },
  {
    slug: "hospitality-erp",
    name: "Hospitality Plus ERP",
    statusKey: "productBuild",
    technologies: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy 2 (async)",
      "PostgreSQL 16 RLS",
      "Celery",
      "Redis",
      "React 18",
      "TypeScript",
    ],
    divisionSlugs: ["enterprise-platforms", "integration-engineering", "cybersecurity"],
    industrySlugs: ["hospitality-tourism"],
    categoryColor: "teal",
  },
  {
    slug: "beyon-ed",
    name: "beyo.ed",
    statusKey: "inDevelopment",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "TipTap 2",
      "libSQL / SQLite",
      "docx",
    ],
    divisionSlugs: ["digital-products", "enterprise-platforms"],
    industrySlugs: ["education-research"],
    categoryColor: "blue",
  },
];

export const solutionSlugs = [
  "enterprise-core",
  "customer-digital",
  "intelligent-operations",
  "connected-data-cloud",
  "legacy-modernisation",
] as const;
export type SolutionSlug = (typeof solutionSlugs)[number];

export const solutionCapabilityMap: Record<SolutionSlug, CapabilitySlug[]> = {
  "enterprise-core": ["enterprise-software", "custom-software-engineering", "business-automation"],
  "customer-digital": ["web-applications", "mobile-applications", "custom-software-engineering"],
  "intelligent-operations": ["artificial-intelligence", "business-automation", "data-platforms"],
  "connected-data-cloud": ["systems-integration", "cloud-solutions", "data-platforms"],
  "legacy-modernisation": [
    "custom-software-engineering",
    "enterprise-software",
    "systems-integration",
    "cloud-solutions",
  ],
};

/** All canonical routes (locale-neutral) including dynamic slugs — used for sitemap & tests. */
export function allRoutePaths(): string[] {
  return [
    "/",
    "/philosophy",
    "/about",
    "/engineering",
    ...divisionSlugs.map((s) => `/engineering/${s}`),
    "/solutions",
    "/technologies",
    "/projects",
    ...projectSlugs.map((s) => `/projects/${s}`),
    "/industries",
    "/process",
    "/contact",
    "/privacy",
  ];
}

export function isKnownRoutePath(pathname: string): boolean {
  return allRoutePaths().includes(pathname);
}
