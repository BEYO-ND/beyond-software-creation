/** Shared field names and allowed option values for enquiry submissions (client + server). */
export const PROJECT_TYPE_VALUES = [
  "enterprise-software",
  "web-application",
  "mobile-application",
  "ai-automation",
  "cloud-solutions",
  "systems-integration",
  "data-platforms",
  "research-prototype",
  "other",
] as const;
export type ProjectTypeValue = (typeof PROJECT_TYPE_VALUES)[number];

export const BUDGET_VALUES = [
  "under-5k",
  "5k-15k",
  "15k-50k",
  "50k-plus",
  "scope-first",
] as const;
export type BudgetValue = (typeof BUDGET_VALUES)[number];

export const CONTACT_METHOD_VALUES = ["email", "video-call", "phone"] as const;
export type ContactMethodValue = (typeof CONTACT_METHOD_VALUES)[number];

export const FIELD_LIMITS = {
  name: { min: 2, max: 100 },
  company: { min: 2, max: 160 },
  email: { max: 254 },
  description: { min: 30, max: 5000 },
} as const;

export type EnquiryPayload = {
  name: string;
  company: string;
  email: string;
  projectType: string;
  description: string;
  budget: string;
  contactMethod: string;
  /** Honeypot field — must be empty for legitimate submissions. */
  website?: string;
};

export type EnquiryFieldKey =
  | "name"
  | "company"
  | "email"
  | "projectType"
  | "description"
  | "budget"
  | "contactMethod";

export type EnquiryApiResponse =
  | { ok: true; code: "ENQUIRY_SENT" }
  | {
      ok: false;
      code:
        | "VALIDATION_FAILED"
        | "INVALID_JSON"
        | "UNSUPPORTED_MEDIA_TYPE"
        | "RATE_LIMITED"
        | "ENQUIRY_DELIVERY_UNCONFIGURED"
        | "ENQUIRY_DELIVERY_FAILED";
      fieldErrors?: Partial<Record<EnquiryFieldKey, string>>;
      retryAfterSeconds?: number;
    };
