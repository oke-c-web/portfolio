/**
 * Contact form contract shared by the browser and the API route.
 * Keeping the rules in one place means the client and the server can never
 * disagree about what a valid submission looks like.
 */

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot: real users never see or fill this field. */
  website?: string;
};

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 4000 },
} as const;

// Pragmatic email check: something@something.tld, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Validates a raw submission. Returns the cleaned values plus per-field errors,
 * so the UI can show messages next to the inputs that need attention.
 */
export function validateContact(input: unknown): {
  values: ContactPayload;
  errors: ContactErrors;
  isValid: boolean;
} {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<
    string,
    unknown
  >;

  const values: ContactPayload = {
    name: asString(raw.name),
    email: asString(raw.email),
    subject: asString(raw.subject),
    message: asString(raw.message),
    website: asString(raw.website),
  };

  const errors: ContactErrors = {};

  if (values.name.length < CONTACT_LIMITS.name.min) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (values.name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Please keep your name under ${CONTACT_LIMITS.name.max} characters.`;
  }

  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (
    values.email.length > CONTACT_LIMITS.email.max ||
    !EMAIL_PATTERN.test(values.email)
  ) {
    errors.email = "Please enter a valid email address, e.g. name@example.com.";
  }

  if (values.subject.length < CONTACT_LIMITS.subject.min) {
    errors.subject = "Please add a short subject line.";
  } else if (values.subject.length > CONTACT_LIMITS.subject.max) {
    errors.subject = `Please keep the subject under ${CONTACT_LIMITS.subject.max} characters.`;
  }

  if (values.message.length < CONTACT_LIMITS.message.min) {
    errors.message = `Please write at least ${CONTACT_LIMITS.message.min} characters so I can reply properly.`;
  } else if (values.message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Please keep the message under ${CONTACT_LIMITS.message.max} characters.`;
  }

  return { values, errors, isValid: Object.keys(errors).length === 0 };
}
