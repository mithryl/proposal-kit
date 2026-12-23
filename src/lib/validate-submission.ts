import type { IntakeForm } from "@/lib/types";

const MAX_TEXT_LENGTH = 200;
const MAX_TEXTAREA_LENGTH = 5000;

// Deliberately strict: one local part, one domain with a dot, no whitespace
// or angle brackets, so the value is safe as a replyTo and mailto target.
const EMAIL_RE = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

export function isEmailAddress(value: unknown): value is string {
  return typeof value === "string" && value.length <= MAX_TEXT_LENGTH && EMAIL_RE.test(value);
}

export function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateIntakeData(
  intake: IntakeForm,
  data: Record<string, unknown>,
): { ok: true; data: Record<string, string> } | { ok: false; error: string } {
  const fields = intake.sections.flatMap((s) => s.fields);
  const declared = new Set(fields.map((f) => f.name));

  for (const key of Object.keys(data)) {
    if (!declared.has(key)) return { ok: false, error: `Unknown field: ${key}` };
  }

  const clean: Record<string, string> = {};
  for (const field of fields) {
    const raw = data[field.name];
    if (raw === undefined) continue;
    if (typeof raw !== "string") return { ok: false, error: `Invalid value: ${field.name}` };

    const max = field.kind === "textarea" ? MAX_TEXTAREA_LENGTH : MAX_TEXT_LENGTH;
    if (raw.length > max) return { ok: false, error: `Too long: ${field.name}` };

    const value = raw.trim();
    if (value === "") continue;

    if (field.kind === "email" && !isEmailAddress(value)) {
      return { ok: false, error: `Invalid email: ${field.name}` };
    }
    if (field.kind === "url" && !isHttpUrl(value)) {
      return { ok: false, error: `Invalid URL: ${field.name}` };
    }
    if (field.kind === "select" && !field.options.some((o) => o.value === value)) {
      return { ok: false, error: `Invalid option: ${field.name}` };
    }

    clean[field.name] = value;
  }

  // Required fields are enforced only in sections the client actually saw.
  for (const section of intake.sections) {
    const visible =
      !section.showWhen ||
      section.showWhen.equals.includes(clean[section.showWhen.name] ?? "");
    if (!visible) continue;
    for (const field of section.fields) {
      if ("required" in field && field.required && !clean[field.name]) {
        return { ok: false, error: `Missing required field: ${field.name}` };
      }
    }
  }

  return { ok: true, data: clean };
}
