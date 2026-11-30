/** Shared (client + server) contact form validation. Runtime-agnostic. */
export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const CONTACT_LIMITS = { name: 100, email: 200, message: 5000 } as const;

export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): {
  data: ContactPayload | null;
  errors: ContactErrors;
} {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const errors: ContactErrors = {};

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > CONTACT_LIMITS.name) errors.name = "Name is too long.";

  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  else if (email.length > CONTACT_LIMITS.email) errors.email = "Email is too long.";

  if (message.length < 10) errors.message = "Message should be at least 10 characters.";
  else if (message.length > CONTACT_LIMITS.message) errors.message = "Message is too long.";

  return Object.keys(errors).length
    ? { data: null, errors }
    : { data: { name, email, message }, errors };
}

export function buildMailto(to: string, { name, email, message }: ContactPayload): string {
  const subject = `Portfolio inquiry from ${name}`;
  const body = `${message}\n\n— ${name} (${email})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
