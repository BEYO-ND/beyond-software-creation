import type {
  CapabilitySlug,
  DivisionSlug,
  IndustrySlug,
  LifecycleSlug,
  ProjectSlug,
  ProjectStatusKey,
  SolutionSlug,
  TechnologyLayerSlug,
} from "@/lib/data/structure";
import type {
  BudgetValue,
  ContactMethodValue,
  ProjectTypeValue,
} from "@/lib/enquiries/schema";

export type DivisionCopy = {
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

export type IndustryCopy = {
  name: string;
  summary: string;
  focusAreas: string[];
};

export type CapabilityCopy = {
  name: string;
  shortLabel: string;
  summary: string;
  problems: string[];
  outcomes: string[];
};

export type SolutionCopy = {
  title: string;
  tagline: string;
  outcome: string;
  scenario: string;
  blocks: string[];
};

export type LifecycleCopy = {
  name: string;
  tagline: string;
  objective: string;
  question: string;
  deliverables: string[];
  qualityGate: string;
};

export type TechnologyLayerCopy = {
  name: string;
  role: string;
  description: string;
};

export type ProjectCopy = {
  tagline: string;
  categoryLabel: string;
  summary: string;
  problem: string;
  solutionOverview: string;
  architectureHighlights: string[];
  keyCapabilities: string[];
  impact: string;
  caveat: string;
  evidenceNote: string;
};

export type Dictionary = {
  meta: {
    companyName: string;
    brandName: string;
    defaultDescription: string;
    homeTitle: string;
    homeDescription: string;
    pages: Record<
      | "philosophy"
      | "about"
      | "engineering"
      | "solutions"
      | "technologies"
      | "projects"
      | "industries"
      | "process"
      | "contact"
      | "privacy",
      { title: string; description: string }
    >;
    divisionDescriptionPrefix: string;
    projectDescriptionPrefix: string;
  };
  common: {
    skipToContent: string;
    brandLogoAlt: string;
    homeLabel: string;
    primaryCta: string;
    learnMore: string;
    readMore: string;
    exploreAll: string;
    backToEngineering: string;
    backToProjects: string;
    backToHome: string;
    viewCaseStudy: string;
    viewDivision: string;
    abilityDisclaimer: string;
    nonPartnershipDisclaimer: string;
    industriesDisclaimer: string;
    languageLabel: string;
    englishShort: string;
    sinhalaShort: string;
    englishFull: string;
    sinhalaFull: string;
    switchToEnglishAria: string;
    switchToSinhalaAria: string;
    motionToggleAriaOn: string;
    motionToggleAriaOff: string;
    openMenuAria: string;
    closeMenuAria: string;
    mobileMenuTitle: string;
    mobileMenuDescription: string;
    engineeringMenuAria: string;
    loadingLabel: string;
    errorTitle: string;
    errorBody: string;
    errorRetry: string;
    errorHome: string;
    errorDigestLabel: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundHint: string;
    breadcrumbsLabel: string;
    homeCrumb: string;
    statusLabel: string;
    relatedDivisionsLabel: string;
    relatedIndustriesLabel: string;
    marketsLabel: string;
    marketsValue: string;
    divisionsLabel: string;
    divisionsValue: string;
    identityLabel: string;
    identityValue: string;
    figurePrefix: string;
    conceptModelNote: string;
  };
  nav: {
    philosophy: string;
    engineering: string;
    solutions: string;
    industries: string;
    projects: string;
    process: string;
    technologies: string;
    about: string;
    contact: string;
    privacy: string;
    primaryAria: string;
    mobilePrimaryAria: string;
    megaDivisionsTitle: string;
    megaExploreTitle: string;
    megaFeaturedTitle: string;
    megaFeaturedBody: string;
    megaFeaturedLink: string;
    mobileGroupPages: string;
    mobileGroupDivisions: string;
    mobileGroupMore: string;
    noJsNavLabel: string;
    footerTagline: string;
    footerExploreTitle: string;
    footerCompanyTitle: string;
    footerCapabilitiesTitle: string;
    footerRights: string;
    footerHonestyNote: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    positioning: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: { label: string; value: string }[];
    stats: { value: string; label: string }[];
    plateTitle: string;
    plateSpec: string;
    visualLabel: string;
    visualCaption: string;
    pauseAria: string;
    resumeAria: string;
    staticNote: string;
    scrollCue: string;
  };
  home: {
    vision: {
      eyebrow: string;
      heading: string;
      lead: string;
      identities: { title: string; body: string }[];
      movements: { title: string; body: string }[];
      linkLabel: string;
    };
    capabilities: {
      eyebrow: string;
      heading: string;
      lead: string;
      domainsLabel: string;
      inspectorLabel: string;
      mappedDivisionsLabel: string;
      problemsLabel: string;
      outcomesLabel: string;
      viewDivisionLabel: string;
      allDomainsSummary: string;
      diagramCaption: string;
      interactionHint: string;
    };
    solutions: {
      eyebrow: string;
      heading: string;
      lead: string;
      outcomeLabel: string;
      blocksLabel: string;
      cta: string;
    };
    tech: {
      eyebrow: string;
      heading: string;
      lead: string;
      cta: string;
      layerLabel: string;
      technologiesLabel: string;
      selectLayerAria: string;
      disclaimer: string;
    };
    projects: {
      eyebrow: string;
      heading: string;
      lead: string;
      ctaAll: string;
    };
    process: {
      eyebrow: string;
      heading: string;
      lead: string;
      cta: string;
      stageLabel: string;
      objectiveLabel: string;
      deliverablesLabel: string;
      gateLabel: string;
      questionLabel: string;
      feedbackNote: string;
      allStagesSummary: string;
    };
    value: {
      eyebrow: string;
      heading: string;
      lead: string;
      principles: { title: string; body: string }[];
      governanceTitle: string;
      governancePoints: string[];
      ctaProcess: string;
      ctaContact: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      lead: string;
      pointsTitle: string;
      points: string[];
      privacyNoteBefore: string;
      privacyLinkLabel: string;
      privacyNoteAfter: string;
      formTitle: string;
    };
    sectionMeta: {
      vision: string;
      capabilities: string;
      solutions: string;
      tech: string;
      projects: string;
      process: string;
      value: string;
      contact: string;
    };
  };
  divisionsPage: {
    eyebrow: string;
    label: string;
    fieldLabels: Record<
      | "problems"
      | "capabilities"
      | "solutions"
      | "technologies"
      | "integrations"
      | "workflows"
      | "demonstrations"
      | "research",
      { title: string; subtitle: string }
    >;
    overviewTitle: string;
    relatedTitle: string;
    otherDivisionsTitle: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    ctaTitle: string;
    ctaBody: string;
  };
  capabilitiesCopy: {
    items: Record<CapabilitySlug, CapabilityCopy>;
  };
  divisions: {
    items: Record<DivisionSlug, DivisionCopy>;
  };
  solutionsPage: {
    eyebrow: string;
    title: string;
    intro: string;
    outcomeLabel: string;
    scenarioLabel: string;
    blocksLabel: string;
    capabilitiesLabel: string;
    divisionsLabel: string;
    mapTitle: string;
    mapIntro: string;
    matrixCaption: string;
    matrixCapabilityHeader: string;
    matrixSolutionHeader: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    ctaTitle: string;
    ctaBody: string;
    items: Record<SolutionSlug, SolutionCopy>;
  };
  technologiesPage: {
    eyebrow: string;
    title: string;
    intro: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    explorerTitle: string;
    matrixTitle: string;
    matrixCaption: string;
    layerHeader: string;
    technologiesHeader: string;
    roleHeader: string;
    layers: Record<TechnologyLayerSlug, TechnologyLayerCopy>;
    ctaTitle: string;
    ctaBody: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    statusLabels: Record<ProjectStatusKey, string>;
    statusExplanations: Record<ProjectStatusKey, string>;
    evidenceBadge: string;
    labels: {
      problem: string;
      solution: string;
      technologies: string;
      capabilities: string;
      impact: string;
      architecture: string;
      caveatTitle: string;
      evidenceTitle: string;
      divisions: string;
      industries: string;
      category: string;
    };
    caseStudy: {
      backLabel: string;
      overviewTitle: string;
      nextProjectLabel: string;
      discussCta: string;
      discussBody: string;
    };
    items: Record<ProjectSlug, ProjectCopy>;
  };
  industriesPage: {
    eyebrow: string;
    title: string;
    intro: string;
    focusLabel: string;
    divisionsLabel: string;
    indexTitle: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    extensibleTitle: string;
    extensibleBody: string;
    ctaLabel: string;
    items: Record<IndustrySlug, IndustryCopy>;
  };
  lifecycle: {
    stageLabel: string;
    items: Record<LifecycleSlug, LifecycleCopy>;
  };
  processPage: {
    eyebrow: string;
    title: string;
    intro: string;
    explorerTitle: string;
    detailTitle: string;
    objectiveLabel: string;
    deliverablesLabel: string;
    gateLabel: string;
    questionLabel: string;
    feedbackTitle: string;
    feedbackIntro: string;
    feedbackReasons: Record<
      | "researchInformsDiscovery"
      | "testingReturnsToEngineering"
      | "operationsFeedImprovement"
      | "improvementRenewsDiscovery",
      string
    >;
    principlesTitle: string;
    principles: { title: string; body: string }[];
    ctaTitle: string;
    ctaBody: string;
  };
  philosophy: {
    eyebrow: string;
    title: string;
    intro: string;
    movementsHeading: string;
    movements: { title: string; body: string }[];
    attributesHeading: string;
    attributes: { term: string; definition: string }[];
    ethicsHeading: string;
    ethics: string[];
    approachHeading: string;
    approach: { verb: string; body: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    whoTitle: string;
    whoParagraphs: string[];
    commitmentsTitle: string;
    commitments: { title: string; body: string }[];
    rdTitle: string;
    rdParagraphs: string[];
    marketsTitle: string;
    marketsParagraphs: string[];
    statsLabels: { label: string; value: string }[];
    ctaTitle: string;
    ctaBody: string;
  };
  engineeringPage: {
    eyebrow: string;
    title: string;
    intro: string;
    servicesTitle: string;
    servicesLead: string;
    services: { title: string; body: string }[];
    divisionsTitle: string;
    divisionsLead: string;
    notTitle: string;
    notBody: string;
    capabilitiesLinkLabel: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    intro: string;
    whatHappensTitle: string;
    steps: { title: string; body: string }[];
    honestyNoteTitle: string;
    honestyNoteBody: string;
    detailsTitle: string;
    details: { label: string; value: string }[];
    privacyBefore: string;
    privacyLink: string;
    privacyAfter: string;
  };
  form: {
    title: string;
    subtitle: string;
    requiredLegend: string;
    honeypotLabel: string;
    fields: {
      name: { label: string; placeholder: string };
      company: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      projectType: { label: string; placeholder: string };
      description: { label: string; placeholder: string; hint: string };
      budget: { label: string; placeholder: string; hint: string };
      contactMethod: { label: string; placeholder: string; hint: string };
    };
    projectTypeOptions: Record<ProjectTypeValue, string>;
    budgetOptions: Record<BudgetValue, string>;
    contactMethodOptions: Record<ContactMethodValue, string>;
    errorsSummaryTitle: string;
    fieldErrors: {
      required: string;
      tooShort: string;
      tooLong: string;
      invalidEmail: string;
      invalidOption: string;
    };
    submitLabel: string;
    submittingLabel: string;
    states: {
      successTitle: string;
      successBody: string;
      sendAnotherLabel: string;
      unconfiguredTitle: string;
      unconfiguredBody: string;
      failedTitle: string;
      failedBody: string;
      rateLimitedBody: string;
      offlineTitle: string;
      offlineBody: string;
    };
    copyDraftLabel: string;
    copiedLabel: string;
    downloadDraftLabel: string;
    draftHeader: string;
    characterCountTemplate: string;
    noscriptNote: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    intro: string;
    scopeNote: string;
    sections: { heading: string; paragraphs: string[]; bullets: string[] }[];
    ctaLabel: string;
  };
};
