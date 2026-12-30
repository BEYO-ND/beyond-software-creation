"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { AlertIcon, CheckIcon, CopyIcon, DownloadIcon } from "@/components/icons";
import { RichText } from "@/components/rich-text";
import {
  BUDGET_VALUES,
  CONTACT_METHOD_VALUES,
  FIELD_LIMITS,
  PROJECT_TYPE_VALUES,
  type BudgetValue,
  type ContactMethodValue,
  type EnquiryApiResponse,
  type EnquiryFieldKey,
  type ProjectTypeValue,
} from "@/lib/enquiries/schema";
import { validateEnquiryPayload, type ValidationErrorCode } from "@/lib/enquiries/validate";
import { plainText } from "@/lib/i18n/text";
import type { Dictionary } from "@/lib/i18n/types";

type FormCopy = Dictionary["form"];

type Values = Record<EnquiryFieldKey, string> & { website: string };

const INITIAL_VALUES: Values = {
  name: "",
  company: "",
  email: "",
  projectType: "",
  description: "",
  budget: "",
  contactMethod: "",
  website: "",
};

type FailureKind = "unconfigured" | "failed" | "rateLimited" | "offline" | "serverValidation";

const FIELD_ORDER: EnquiryFieldKey[] = [
  "name",
  "company",
  "email",
  "projectType",
  "description",
  "budget",
  "contactMethod",
];

export function EnquiryForm({
  dict,
  idPrefix,
}: {
  dict: FormCopy;
  idPrefix?: string;
}) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const base = idPrefix || `eq-${reactId}`;

  const [values, setValues] = useState<Values>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<EnquiryFieldKey, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<{
    kind: FailureKind;
    retryAfter?: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function fieldId(key: EnquiryFieldKey): string {
    return `${base}-${key}`;
  }

  function limitFor(key: EnquiryFieldKey): { min?: number; max?: number } {
    if (key === "name") return FIELD_LIMITS.name;
    if (key === "company") return FIELD_LIMITS.company;
    if (key === "email") return { max: FIELD_LIMITS.email.max };
    if (key === "description") return FIELD_LIMITS.description;
    return {};
  }

  function formatFieldError(codeOrMessage: string, key: EnquiryFieldKey): string {
    const template = dict.fieldErrors[codeOrMessage as ValidationErrorCode];
    const tpl = template ?? codeOrMessage;
    const { min, max } = limitFor(key);
    return tpl
      .replace("{field}", plainText(dict.fields[key].label))
      .replace("{min}", min !== undefined ? String(min) : "")
      .replace("{max}", max !== undefined ? String(max) : "");
  }

  function setField(key: EnquiryFieldKey, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function buildDraftText(): string {
    const projectTypeLabel =
      (dict.projectTypeOptions as Record<string, string>)[values.projectType] ||
      values.projectType;
    const budgetLabel = (dict.budgetOptions as Record<string, string>)[values.budget] || values.budget;
    const contactLabel =
      (dict.contactMethodOptions as Record<string, string>)[values.contactMethod] ||
      values.contactMethod;

    return [
      plainText(dict.draftHeader),
      "",
      `${plainText(dict.fields.name.label)}: ${values.name}`,
      `${plainText(dict.fields.company.label)}: ${values.company}`,
      `${plainText(dict.fields.email.label)}: ${values.email}`,
      `${plainText(dict.fields.projectType.label)}: ${plainText(projectTypeLabel)}`,
      `${plainText(dict.fields.budget.label)}: ${plainText(budgetLabel)}`,
      `${plainText(dict.fields.contactMethod.label)}: ${plainText(contactLabel)}`,
      "",
      `${plainText(dict.fields.description.label)}:`,
      values.description,
    ].join("\n");
  }

  async function handleCopyDraft() {
    const text = buildDraftText();
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 3000);
    }
  }

  function handleDownloadDraft() {
    const text = buildDraftText();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "beyond-project-enquiry-draft.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setFailure(null);
    setCopied(false);

    const clientResult = validateEnquiryPayload(values);
    if (!clientResult.ok) {
      if (clientResult.honeypotTriggered) {
        setFailure({ kind: "serverValidation" });
        setTimeout(() => statusRef.current?.focus(), 0);
        return;
      }
      const mapped: Partial<Record<EnquiryFieldKey, string>> = {};
      for (const key of FIELD_ORDER) {
        const code = clientResult.fieldErrors[key];
        if (code) mapped[key] = formatFieldError(code, key);
      }
      setErrors(mapped);
      setTimeout(() => summaryRef.current?.focus(), 0);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clientResult.data),
      });

      let body: EnquiryApiResponse | null = null;
      try {
        body = (await res.json()) as EnquiryApiResponse;
      } catch {
        body = null;
      }

      // Never show false success: only explicit 200 + ENQUIRY_SENT confirms delivery.
      if (res.status === 200 && body && body.ok === true && body.code === "ENQUIRY_SENT") {
        setSent(true);
        setValues(INITIAL_VALUES);
        return;
      }

      if (res.status === 400 && body && !body.ok && body.fieldErrors) {
        const entries = Object.entries(body.fieldErrors).filter(
          (entry): entry is [EnquiryFieldKey, string] =>
            FIELD_ORDER.includes(entry[0] as EnquiryFieldKey) && Boolean(entry[1])
        );
        if (entries.length > 0) {
          const mapped: Partial<Record<EnquiryFieldKey, string>> = {};
          for (const [k, code] of entries) mapped[k] = formatFieldError(code, k);
          setErrors(mapped);
          setTimeout(() => summaryRef.current?.focus(), 0);
          return;
        }
        setFailure({ kind: "serverValidation" });
        setTimeout(() => statusRef.current?.focus(), 0);
        return;
      }

      if (res.status === 429 || (body && !body.ok && body.code === "RATE_LIMITED")) {
        const retryHeader = Number(res.headers.get("retry-after"));
        const retryBody =
          body && !body.ok && "retryAfterSeconds" in body && body.retryAfterSeconds
            ? Number(body.retryAfterSeconds)
            : undefined;
        setFailure({
          kind: "rateLimited",
          retryAfter: retryBody || (Number.isFinite(retryHeader) ? retryHeader : undefined),
        });
        setTimeout(() => statusRef.current?.focus(), 0);
        return;
      }

      if (res.status === 503 || (body && !body.ok && body.code === "ENQUIRY_DELIVERY_UNCONFIGURED")) {
        setFailure({ kind: "unconfigured" });
      } else {
        setFailure({ kind: "failed" });
      }
      setTimeout(() => statusRef.current?.focus(), 0);
    } catch {
      setFailure({ kind: "offline" });
      setTimeout(() => statusRef.current?.focus(), 0);
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div
        ref={statusRef}
        role="status"
        aria-live="polite"
        tabIndex={-1}
        className="border border-accent bg-raised p-7 sm:p-10"
      >
        <div className="flex items-center gap-3 text-accent">
          <CheckIcon size={24} />
          <h3 className="display-sub">{dict.states.successTitle}</h3>
        </div>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          <RichText text={dict.states.successBody} />
        </p>
        <button
          type="button"
          className="btn-secondary mt-7"
          onClick={() => {
            setSent(false);
            setErrors({});
            setFailure(null);
            setTimeout(() => firstInputRef.current?.focus(), 0);
          }}
        >
          {dict.states.sendAnotherLabel}
        </button>
      </div>
    );
  }

  const errorKeys = FIELD_ORDER.filter((k) => Boolean(errors[k]));
  const countText = dict.characterCountTemplate
    .replace("{count}", String(values.description.length))
    .replace("{max}", String(FIELD_LIMITS.description.max));

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="relative">
      <p className="text-sm text-ink-muted">{dict.requiredLegend}</p>

      {/* Honeypot — hidden from humans & assistive tech, bots fill it */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={`${base}-website`}>{dict.honeypotLabel}</label>
        <input
          id={`${base}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => {
            const website = e.target.value;
            setValues((prev) => ({ ...prev, website }));
          }}
        />
      </div>

      {errorKeys.length > 0 ? (
        <div
          ref={summaryRef}
          id={`${base}-summary`}
          tabIndex={-1}
          role="alert"
          className="mt-5 border-l-4 border-danger bg-elevated p-5 text-ink"
        >
          <p className="font-semibold text-danger">{dict.errorsSummaryTitle}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {errorKeys.map((key) => (
              <li key={key}>
                <a
                  href={`#${fieldId(key)}`}
                  className="link-inline"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(fieldId(key))?.focus();
                  }}
                >
                  {errors[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor={fieldId("name")} className="mb-2 block text-sm font-semibold text-ink">
            {dict.fields.name.label}
          </label>
          <input
            ref={firstInputRef}
            id={fieldId("name")}
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={FIELD_LIMITS.name.max + 20}
            placeholder={dict.fields.name.placeholder}
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? `${fieldId("name")}-error` : undefined}
            className="field-input"
          />
          {errors.name ? (
            <p id={`${fieldId("name")}-error`} className="mt-1.5 text-sm text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>

        {/* Company */}
        <div>
          <label htmlFor={fieldId("company")} className="mb-2 block text-sm font-semibold text-ink">
            {dict.fields.company.label}
          </label>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            required
            autoComplete="organization"
            maxLength={FIELD_LIMITS.company.max + 20}
            placeholder={dict.fields.company.placeholder}
            value={values.company}
            onChange={(e) => setField("company", e.target.value)}
            aria-invalid={errors.company ? "true" : undefined}
            aria-describedby={errors.company ? `${fieldId("company")}-error` : undefined}
            className="field-input"
          />
          {errors.company ? (
            <p id={`${fieldId("company")}-error`} className="mt-1.5 text-sm text-danger">
              {errors.company}
            </p>
          ) : null}
        </div>

        {/* Email */}
        <div>
          <label htmlFor={fieldId("email")} className="mb-2 block text-sm font-semibold text-ink">
            {dict.fields.email.label}
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={FIELD_LIMITS.email.max}
            placeholder={dict.fields.email.placeholder}
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? `${fieldId("email")}-error` : undefined}
            className="field-input"
          />
          {errors.email ? (
            <p id={`${fieldId("email")}-error`} className="mt-1.5 text-sm text-danger">
              {errors.email}
            </p>
          ) : null}
        </div>

        {/* Project type */}
        <div>
          <label htmlFor={fieldId("projectType")} className="mb-2 block text-sm font-semibold text-ink">
            {dict.fields.projectType.label}
          </label>
          <select
            id={fieldId("projectType")}
            name="projectType"
            required
            value={values.projectType}
            onChange={(e) => setField("projectType", e.target.value)}
            aria-invalid={errors.projectType ? "true" : undefined}
            aria-describedby={errors.projectType ? `${fieldId("projectType")}-error` : undefined}
            className="field-input"
          >
            <option value="">{dict.fields.projectType.placeholder}</option>
            {PROJECT_TYPE_VALUES.map((v: ProjectTypeValue) => (
              <option key={v} value={v}>
                {plainText(dict.projectTypeOptions[v])}
              </option>
            ))}
          </select>
          {errors.projectType ? (
            <p id={`${fieldId("projectType")}-error`} className="mt-1.5 text-sm text-danger">
              {errors.projectType}
            </p>
          ) : null}
        </div>

        {/* Budget */}
        <div>
          <label htmlFor={fieldId("budget")} className="mb-2 block text-sm font-semibold text-ink">
            {dict.fields.budget.label}
          </label>
          <select
            id={fieldId("budget")}
            name="budget"
            required
            value={values.budget}
            onChange={(e) => setField("budget", e.target.value)}
            aria-invalid={errors.budget ? "true" : undefined}
            aria-describedby={`${fieldId("budget")}-hint${errors.budget ? ` ${fieldId("budget")}-error` : ""}`}
            className="field-input"
          >
            <option value="">{dict.fields.budget.placeholder}</option>
            {BUDGET_VALUES.map((v: BudgetValue) => (
              <option key={v} value={v}>
                {plainText(dict.budgetOptions[v])}
              </option>
            ))}
          </select>
          <p id={`${fieldId("budget")}-hint`} className="mt-1.5 text-sm text-ink-faint">
            <RichText text={dict.fields.budget.hint} />
          </p>
          {errors.budget ? (
            <p id={`${fieldId("budget")}-error`} className="mt-1 text-sm text-danger">
              {errors.budget}
            </p>
          ) : null}
        </div>

        {/* Contact method */}
        <div>
          <label htmlFor={fieldId("contactMethod")} className="mb-2 block text-sm font-semibold text-ink">
            {dict.fields.contactMethod.label}
          </label>
          <select
            id={fieldId("contactMethod")}
            name="contactMethod"
            required
            value={values.contactMethod}
            onChange={(e) => setField("contactMethod", e.target.value)}
            aria-invalid={errors.contactMethod ? "true" : undefined}
            aria-describedby={`${fieldId("contactMethod")}-hint${errors.contactMethod ? ` ${fieldId("contactMethod")}-error` : ""}`}
            className="field-input"
          >
            <option value="">{dict.fields.contactMethod.placeholder}</option>
            {CONTACT_METHOD_VALUES.map((v: ContactMethodValue) => (
              <option key={v} value={v}>
                {plainText(dict.contactMethodOptions[v])}
              </option>
            ))}
          </select>
          <p id={`${fieldId("contactMethod")}-hint`} className="mt-1.5 text-sm text-ink-faint">
            <RichText text={dict.fields.contactMethod.hint} />
          </p>
          {errors.contactMethod ? (
            <p id={`${fieldId("contactMethod")}-error`} className="mt-1 text-sm text-danger">
              {errors.contactMethod}
            </p>
          ) : null}
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor={fieldId("description")} className="text-sm font-semibold text-ink">
              {dict.fields.description.label}
            </label>
            <span className="font-mono text-xs text-ink-faint">{countText}</span>
          </div>
          <textarea
            id={fieldId("description")}
            name="description"
            required
            rows={6}
            maxLength={FIELD_LIMITS.description.max}
            placeholder={dict.fields.description.placeholder}
            value={values.description}
            onChange={(e) => setField("description", e.target.value)}
            aria-invalid={errors.description ? "true" : undefined}
            aria-describedby={`${fieldId("description")}-hint${errors.description ? ` ${fieldId("description")}-error` : ""}`}
            className="field-input"
          />
          <p id={`${fieldId("description")}-hint`} className="mt-1.5 text-sm text-ink-faint">
            <RichText text={dict.fields.description.hint} />
          </p>
          {errors.description ? (
            <p id={`${fieldId("description")}-error`} className="mt-1 text-sm text-danger">
              {errors.description}
            </p>
          ) : null}
        </div>
      </div>

      <noscript>
        <p className="mt-5 border border-hairline bg-elevated p-4 text-sm text-ink">
          {dict.noscriptNote}
        </p>
      </noscript>

      {failure ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className="mt-6 border border-warning bg-elevated p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <AlertIcon size={22} className="mt-1 shrink-0 text-warning" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">
                {failure.kind === "unconfigured"
                  ? dict.states.unconfiguredTitle
                  : failure.kind === "offline"
                    ? dict.states.offlineTitle
                    : failure.kind === "rateLimited"
                      ? dict.states.failedTitle
                      : failure.kind === "serverValidation"
                        ? dict.errorsSummaryTitle
                        : dict.states.failedTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                <RichText
                  text={
                    failure.kind === "unconfigured"
                      ? dict.states.unconfiguredBody
                      : failure.kind === "offline"
                        ? dict.states.offlineBody
                        : failure.kind === "rateLimited"
                          ? dict.states.rateLimitedBody
                          : dict.states.failedBody
                  }
                />
                {failure.kind === "rateLimited" && failure.retryAfter ? (
                  <span className="mt-1 block font-mono text-xs text-warning">
                    Retry-After: {failure.retryAfter}s
                  </span>
                ) : null}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={handleCopyDraft} className="btn-secondary !min-h-11 !px-4 text-sm">
                  {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                  {plainText(copied ? dict.copiedLabel : dict.copyDraftLabel)}
                </button>
                <button type="button" onClick={handleDownloadDraft} className="btn-secondary !min-h-11 !px-4 text-sm">
                  <DownloadIcon size={16} />
                  {plainText(dict.downloadDraftLabel)}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-8">
        <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
          {submitting ? dict.submittingLabel : dict.submitLabel}
        </button>
      </div>
    </form>
  );
}
