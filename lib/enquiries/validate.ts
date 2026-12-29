import {
  BUDGET_VALUES,
  CONTACT_METHOD_VALUES,
  FIELD_LIMITS,
  PROJECT_TYPE_VALUES,
  type EnquiryFieldKey,
  type EnquiryPayload,
} from "./schema";

export type ValidationErrorCode =
  | "required"
  | "tooShort"
  | "tooLong"
  | "invalidEmail"
  | "invalidOption";

export type ValidationResult =
  | { ok: true; data: EnquiryPayload }
  | {
      ok: false;
      fieldErrors: Partial<Record<EnquiryFieldKey, ValidationErrorCode>>;
      honeypotTriggered?: boolean;
    };

const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}



export function validateEnquiryPayload(input: unknown): ValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      ok: false,
      fieldErrors: {
        name: "required",
        company: "required",
        email: "required",
        projectType: "required",
        description: "required",
        budget: "required",
        contactMethod: "required",
      },
    };
  }

  const body = input as Record<string, unknown>;
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return { ok: false, fieldErrors: {}, honeypotTriggered: true };
  }

  const fieldErrors: Partial<Record<EnquiryFieldKey, ValidationErrorCode>> = {};

  const name = cleanString(body.name);
  const company = cleanString(body.company);
  const email = cleanString(body.email);
  const description = cleanString(body.description);
  const projectType = cleanString(body.projectType);
  const budget = cleanString(body.budget);
  const contactMethod = cleanString(body.contactMethod);

  if (!name) fieldErrors.name = "required";
  else if (name.length < FIELD_LIMITS.name.min) fieldErrors.name = "tooShort";
  else if (name.length > FIELD_LIMITS.name.max) fieldErrors.name = "tooLong";

  if (!company) fieldErrors.company = "required";
  else if (company.length < FIELD_LIMITS.company.min) fieldErrors.company = "tooShort";
  else if (company.length > FIELD_LIMITS.company.max) fieldErrors.company = "tooLong";

  if (!email) fieldErrors.email = "required";
  else if (email.length > FIELD_LIMITS.email.max) fieldErrors.email = "tooLong";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "invalidEmail";

  if (!projectType) fieldErrors.projectType = "required";
  else if (!(PROJECT_TYPE_VALUES as readonly string[]).includes(projectType)) {
    fieldErrors.projectType = "invalidOption";
  }

  if (!description) fieldErrors.description = "required";
  else if (description.length < FIELD_LIMITS.description.min) {
    fieldErrors.description = "tooShort";
  } else if (description.length > FIELD_LIMITS.description.max) {
    fieldErrors.description = "tooLong";
  }

  if (!budget) fieldErrors.budget = "required";
  else if (!(BUDGET_VALUES as readonly string[]).includes(budget)) {
    fieldErrors.budget = "invalidOption";
  }

  if (!contactMethod) fieldErrors.contactMethod = "required";
  else if (!(CONTACT_METHOD_VALUES as readonly string[]).includes(contactMethod)) {
    fieldErrors.contactMethod = "invalidOption";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    data: { name, company, email, projectType, description, budget, contactMethod },
  };
}
