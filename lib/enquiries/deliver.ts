import type { EnquiryPayload } from "./schema";
import { PROJECT_TYPE_VALUES } from "./schema";

export type DeliveryResult =
  | { ok: true; provider: "webhook" | "resend" }
  | {
      ok: false;
      reason: "unconfigured" | "upstream_error";
      detail?: string;
    };

export type DeliverEnv = {
  ENQUIRY_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
  ENQUIRY_TO_EMAIL?: string;
  ENQUIRY_FROM_EMAIL?: string;
};

export function formatEnquiryText(data: EnquiryPayload, nowIso: string): string {
  const typeLabel =
    (PROJECT_TYPE_VALUES as readonly string[]).includes(data.projectType)
      ? data.projectType
      : "unknown";
  return [
    "New website enquiry — BEYO.ND",
    "",
    `Submitted (UTC): ${nowIso}`,
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Project type: ${typeLabel}`,
    `Budget range: ${data.budget}`,
    `Preferred contact method: ${data.contactMethod}`,
    "",
    "Project description:",
    data.description,
  ].join("\n");
}

export async function deliverEnquiry(
  data: EnquiryPayload,
  env: DeliverEnv = {
    ENQUIRY_WEBHOOK_URL: process.env.ENQUIRY_WEBHOOK_URL,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    ENQUIRY_TO_EMAIL: process.env.ENQUIRY_TO_EMAIL,
    ENQUIRY_FROM_EMAIL: process.env.ENQUIRY_FROM_EMAIL,
  },
  fetchImpl: typeof fetch = fetch
): Promise<DeliveryResult> {
  const webhookUrl = env.ENQUIRY_WEBHOOK_URL?.trim();
  const resendKey = env.RESEND_API_KEY?.trim();
  const toEmail = env.ENQUIRY_TO_EMAIL?.trim();
  const nowIso = new Date().toISOString();
  const text = formatEnquiryText(data, nowIso);

  if (webhookUrl) {
    try {
      const parsed = new URL(webhookUrl);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return { ok: false, reason: "upstream_error", detail: "invalid_webhook_protocol" };
      }
    } catch {
      return { ok: false, reason: "upstream_error", detail: "invalid_webhook_url" };
    }

    try {
      const res = await fetchImpl(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          submittedAt: nowIso,
          source: "beyond-website",
          formattedText: text,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        return { ok: false, reason: "upstream_error", detail: `webhook_http_${res.status}` };
      }
      return { ok: true, provider: "webhook" };
    } catch (err) {
      return {
        ok: false,
        reason: "upstream_error",
        detail: err instanceof Error ? err.name : "webhook_network_error",
      };
    }
  }

  if (resendKey && toEmail) {
    const fromEmail =
      env.ENQUIRY_FROM_EMAIL?.trim() ||
      "BEYO.ND Website Enquiries <onboarding@resend.dev>";
    try {
      const res = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `BEYO.ND enquiry: ${data.projectType} — ${data.company}`,
          text,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        return { ok: false, reason: "upstream_error", detail: `resend_http_${res.status}` };
      }
      return { ok: true, provider: "resend" };
    } catch (err) {
      return {
        ok: false,
        reason: "upstream_error",
        detail: err instanceof Error ? err.name : "resend_network_error",
      };
    }
  }

  return { ok: false, reason: "unconfigured" };
}
