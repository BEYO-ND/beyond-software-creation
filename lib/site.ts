export type NavItem = { href: string; label: string };

export const primaryNav: NavItem[] = [
  { href: "/philosophy", label: "Philosophy" },
  { href: "/engineering", label: "Engineering" },
  { href: "/industries", label: "Industries" },
];

export const siteName = "BEYO.ND";
export const companyName = "BEYOND Software Creation";
export const siteUrl = "https://beyond.lk";

export type Division = {
  slug: string;
  name: string;
  mandate: string;
  summary: string;
  problems: string[];
  capabilities: string[];
  solutions: string[];
  technologies: string[];
  integrations: string[];
  workflows: string[];
  demonstrations: string[];
  research: string[];
};

export const divisions: Division[] = [
  {
    slug: "enterprise-platforms",
    name: "Enterprise Platforms",
    mandate: "Systems of record and durable business software.",
    summary:
      "We engineer the software that runs an organisation: operations, finance, inventory, workflow and industry-specific platforms.",
    problems: [
      "Operations run on spreadsheets and disconnected departments",
      "Ageing systems that resist change and vendor lock-in",
      "Manual approvals and missing compliance evidence",
    ],
    capabilities: [
      "Custom enterprise software",
      "Business management systems",
      "SaaS development",
      "Proprietary software products",
      "Legacy system modernisation",
    ],
    solutions: [
      "Operations management platforms",
      "Industry back-office systems",
      "Workflow and approval engines",
      "Multi-tenant SaaS products",
      "Phased legacy replacement",
    ],
    technologies: [
      "TypeScript",
      "PostgreSQL",
      "Workflow engines",
      "Identity providers",
      "Message queues",
      "Container platforms",
    ],
    integrations: [
      "ERP, accounting and HR systems",
      "CRM and payment providers",
      "Industry APIs",
    ],
    workflows: [
      "Order intake → approval → fulfilment → invoice",
      "Employee onboarding → role provisioning → audit",
      "Legacy migration → parallel run → cutover",
    ],
    demonstrations: [
      "Operations cockpit with synthetic data",
      "Before/after modernisation walkthrough",
    ],
    research: [
      "Composable enterprise architecture",
      "Workflow domain-specific languages",
      "Migration assurance",
    ],
  },
  {
    slug: "digital-products",
    name: "Digital Products & Experience",
    mandate: "Customer-facing and product-grade digital experiences.",
    summary:
      "Web and mobile products where experience quality, accessibility and performance are part of the product itself.",
    problems: [
      "Outdated digital front doors and low conversion",
      "Inaccessible interfaces and poor mobile experience",
      "Design-engineering handoff gaps",
    ],
    capabilities: [
      "Web application engineering",
      "Mobile application development",
      "UI/UX engineering",
      "Digital product engineering",
    ],
    solutions: [
      "Customer portals",
      "Booking and commerce experiences",
      "Dashboards and progressive web apps",
      "Cross-platform mobile applications",
    ],
    technologies: [
      "React / Next.js",
      "React Native / Expo",
      "Design tokens",
      "Accessibility tooling",
      "Headless commerce",
    ],
    integrations: [
      "Payments and CMS",
      "Identity and CRM",
      "Analytics and POS",
    ],
    workflows: [
      "Discovery → prototype → usability test → build",
      "Accessibility audit → remediation → launch",
    ],
    demonstrations: [
      "Component playground",
      "Performance before/after lab",
      "Product configurator",
    ],
    research: [
      "Adaptive interfaces",
      "Inclusive Sinhala interaction",
      "Spatial UI on the web",
    ],
  },
  {
    slug: "intelligence-automation",
    name: "Intelligence & Automation",
    mandate: "Applied AI and intelligent process automation.",
    summary:
      "AI and automation applied where they reduce real work and improve decisions, with explainability and human review.",
    problems: [
      "Repetitive manual and document-heavy work",
      "Slow support and inconsistent decisions",
      "Knowledge trapped in individuals",
    ],
    capabilities: [
      "Artificial intelligence",
      "Intelligent automation",
    ],
    solutions: [
      "Knowledge assistants",
      "Document intake and extraction",
      "AI-assisted support",
      "Workflow automation",
    ],
    technologies: [
      "Language models",
      "Embeddings and pgvector",
      "Document parsers",
      "Evaluation platforms",
      "Policy engines",
    ],
    integrations: [
      "Business systems and document storage",
      "Communication channels",
      "Human review queues",
    ],
    workflows: [
      "Upload → extract → validate → human review → post",
      "Question → retrieve approved knowledge → answer with citation",
    ],
    demonstrations: [
      "Grounded Q&A demo",
      "Document triage with synthetic files",
    ],
    research: [
      "Sinhala-language NLP",
      "On-device inference",
      "Agent evaluation",
      "Uncertainty communication",
    ],
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud & Infrastructure",
    mandate: "Resilient, secure and cost-aware platforms.",
    summary:
      "The cloud platforms, networks, environments and delivery pipelines that software runs on.",
    problems: [
      "Fragile hosting and unpredictable cost",
      "Manual deployments and scattered environments",
      "Weak observability and recovery",
    ],
    capabilities: [
      "Cloud architecture",
      "Infrastructure engineering",
    ],
    solutions: [
      "Landing zones",
      "Scalable web platforms",
      "Hybrid and edge delivery",
      "Disaster recovery",
    ],
    technologies: [
      "AWS",
      "Cloudflare",
      "Terraform / OpenTofu",
      "Docker",
      "OpenTelemetry",
      "Grafana",
    ],
    integrations: [
      "DNS, CDN and WAF",
      "Monitoring and identity",
      "AI and communication providers",
    ],
    workflows: [
      "Pull request → CI → staging → approval → production",
      "Backup → restore drill",
      "Cost alert → rightsize",
    ],
    demonstrations: [
      "Architecture explorer",
      "Failover sandbox (simulated)",
      "Cost-versus-resilience explorer",
    ],
    research: [
      "Edge computing",
      "Residency-aware deployment",
      "Carbon-aware scheduling",
    ],
  },
  {
    slug: "data-connected-systems",
    name: "Data & Connected Systems",
    mandate: "Trustworthy data and physical-digital systems.",
    summary:
      "Turning operational data into reliable information, and connecting software to the physical world through IoT and edge systems.",
    problems: [
      "Siloed and untrusted data",
      "No single view of operations",
      "Unmonitored equipment and manual reporting",
    ],
    capabilities: [
      "Data engineering",
      "Analytics and business intelligence",
      "IoT and connected systems",
    ],
    solutions: [
      "Management dashboards",
      "Operational intelligence",
      "Sensor monitoring",
      "Data platforms",
    ],
    technologies: [
      "PostgreSQL",
      "Python",
      "BI tooling",
      "MQTT",
      "Time-series stores",
      "Edge gateways",
    ],
    integrations: [
      "Sensors and industrial systems",
      "ERP and CRM",
      "Alerting channels",
    ],
    workflows: [
      "Sensor → gateway → validate → store → dashboard → alert",
      "Source export → transform → quality checks → report",
    ],
    demonstrations: [
      "Live telemetry wall (simulated)",
      "Data-lineage explorer",
    ],
    research: [
      "Edge analytics",
      "Digital twins",
      "Privacy-preserving analytics",
    ],
  },
  {
    slug: "integration-engineering",
    name: "Integration Engineering",
    mandate: "Reliable connections between systems.",
    summary:
      "Making heterogeneous systems work as one dependable ecosystem through APIs, events and controlled synchronisation.",
    problems: [
      "Duplicated data and broken handoffs",
      "Vendor sprawl and brittle point-to-point links",
      "Missing audit trails",
    ],
    capabilities: [
      "API engineering",
      "System integration",
    ],
    solutions: [
      "Integration layers and API gateways",
      "Event-driven synchronisation",
      "CRM/ERP connectors",
      "Communication adapters",
    ],
    technologies: [
      "REST / OpenAPI",
      "Webhooks",
      "Message queues",
      "OAuth2",
      "Signature verification",
    ],
    integrations: [
      "Every division",
      "External SaaS and partner systems",
    ],
    workflows: [
      "Payment webhook → verify → idempotent update → notify",
      "CRM update → outbox → retry → audit",
    ],
    demonstrations: [
      "Live integration map",
      "Webhook inspector",
      "Replay/retry simulator",
    ],
    research: [
      "Event mesh architecture",
      "Zero-trust service communication",
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity & Secure Engineering",
    mandate: "Security by design and defence in depth.",
    summary:
      "Protecting visitors, data and business systems through secure architecture, engineering practice, testing and response.",
    problems: [
      "Credential theft and access flaws",
      "Insecure uploads and third-party risk",
      "Incident blind spots and insecure AI features",
    ],
    capabilities: [
      "Cybersecurity",
      "Secure software engineering",
    ],
    solutions: [
      "Threat modelling and secure architecture review",
      "Hardening and monitoring",
      "Identity design and incident response",
    ],
    technologies: [
      "OWASP ASVS",
      "ZAP and Burp",
      "Semgrep",
      "Trivy",
      "Cloudflare WAF",
      "Secrets managers",
    ],
    integrations: [
      "All divisions",
      "Legal and privacy",
      "Cloud and CI/CD",
    ],
    workflows: [
      "Threat model → controls → tests → pen test → release gate",
      "Alert → triage → contain → recover → postmortem",
    ],
    demonstrations: [
      "Safe vulnerability lab",
      "Threat-model builder",
      "Prompt-injection awareness demo",
    ],
    research: [
      "AI agent security",
      "Supply-chain provenance",
      "Privacy-enhancing technologies",
    ],
  },
  {
    slug: "research-emerging-technology",
    name: "Research & Emerging Technology",
    mandate: "Deliberate exploration of what comes next.",
    summary:
      "Exploring emerging technology with rigour, publishing findings and feeding proven ideas into engineering.",
    problems: [
      "Deciding where to invest amid hype",
      "Understanding impact before adoption",
      "Building durable differentiation",
    ],
    capabilities: [
      "Research and development",
      "Emerging technologies",
    ],
    solutions: [
      "Research notes and prototypes",
      "Feasibility studies",
      "Technology recommendations",
    ],
    technologies: [
      "WebGPU",
      "Spatial computing",
      "Local AI models",
      "Sinhala language technology",
      "Edge computing",
    ],
    integrations: [
      "AI Laboratory",
      "3D Universe",
      "Publications",
    ],
    workflows: [
      "Question → literature scan → prototype → evaluate → publish or archive",
    ],
    demonstrations: [
      "Research Laboratory scenes",
      "Prototype embeds",
    ],
    research: [
      "Sinhala computing",
      "Spatial interfaces",
      "Trustworthy AI",
      "Sustainable computing",
    ],
  },
];

export type Industry = { slug: string; name: string; summary: string };

export const industries: Industry[] = [
  { slug: "hospitality-tourism", name: "Hospitality & Tourism", summary: "Fragmented guest data, manual bookings, seasonal operations and multilingual guests." },
  { slug: "healthcare", name: "Healthcare", summary: "Appointment and records workflows, consent, interoperability and safe automation." },
  { slug: "manufacturing", name: "Manufacturing", summary: "Production visibility, machine data, maintenance planning and quality tracking." },
  { slug: "logistics-supply-chain", name: "Logistics & Supply Chain", summary: "Fleet visibility, exception handling, partner integration and document friction." },
  { slug: "retail-ecommerce", name: "Retail & E-commerce", summary: "Channel integration, inventory accuracy, customer insight and back-office links." },
  { slug: "finance", name: "Finance", summary: "Workflow automation, risk controls, reporting and integration with core systems." },
  { slug: "professional-services", name: "Professional Services", summary: "Client and matter management, knowledge reuse, billing integration and proposals." },
  { slug: "education-research", name: "Education & Research", summary: "Learning systems, research data, administration, multilingual access and accessibility." },
  { slug: "agriculture-agritech", name: "Agriculture & Agritech", summary: "Field data, traceability, advisory and low-connectivity access." },
  { slug: "construction-real-estate", name: "Construction & Real Estate", summary: "Project coordination, document control, procurement and asset operations." },
  { slug: "industrial-operations", name: "Industrial Operations", summary: "Monitoring, maintenance, safety and operational intelligence with OT/IT boundaries." },
  { slug: "technology-intensive", name: "Technology-Intensive Sectors", summary: "Platform engineering, AI adoption, architecture, scaling and security." },
];
