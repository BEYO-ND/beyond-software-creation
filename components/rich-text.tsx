import { Fragment, type ReactNode } from "react";
import { hasNoSinhala } from "@/lib/i18n/text";

/**
 * Renders dictionary strings without dangerouslySetInnerHTML.
 * - Text wrapped in backticks (`FastAPI`) becomes <span lang="en" dir="ltr">FastAPI</span>
 *   so screen readers switch to English pronunciation (WCAG 3.1.2 Language of Parts)
 *   and Latin tech terms render in Inter rather than Sinhala fallback metrics.
 * - Strings that contain no Sinhala characters at all (technology chips, brand names)
 *   are automatically marked lang="en" dir="ltr".
 */
export function RichText({ text }: { text: string }): ReactNode {
  if (!text.includes("`")) {
    if (hasNoSinhala(text) && /[A-Za-z]/.test(text)) {
      return (
        <span lang="en" dir="ltr">
          {text}
        </span>
      );
    }
    return text;
  }

  const parts = text.split(/`([^`]+)`/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} lang="en" dir="ltr">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
