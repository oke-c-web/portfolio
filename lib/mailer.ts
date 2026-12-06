/**
 * Server-only email delivery for the contact form.
 *
 * Two providers are supported and selected by environment variables:
 *
 *  1. Resend (HTTPS API)  — RESEND_API_KEY set. Recommended on Render,
 *     including Free instances, because it never opens an SMTP port.
 *  2. SMTP                — SMTP_HOST + SMTP_USER + SMTP_PASS set.
 *     Works with Gmail app passwords, Mailgun, SendGrid, Zoho, etc.
 *     Render Free instances block outbound SMTP ports, so use Resend there.
 *
 * If nothing is configured the function reports `not_configured` and the API
 * returns an error instead of pretending the message was sent.
 *
 * No credentials are ever logged.
 */

import type { ContactPayload } from "./contact";

export type DeliveryResult =
  | { delivered: true; provider: "resend" | "smtp" }
  | {
      delivered: false;
      reason: "not_configured" | "provider_error";
      /** Safe, user-facing detail. Never contains credentials. */
      detail: string;
    };

type EmailMessage = {
  to: string;
  from: string;
  subject: string;
  text: string;
  html: string;
  replyTo: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildMessage(payload: ContactPayload): EmailMessage | null {
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!to || !from) return null;

  const safe = {
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    subject: escapeHtml(payload.subject),
    message: escapeHtml(payload.message).replace(/\n/g, "<br />"),
  };

  const text = [
    "New message from your portfolio contact form",
    "",
    `Name:    ${payload.name}`,
    `Email:   ${payload.email}`,
    `Subject: ${payload.subject}`,
    "",
    payload.message,
  ].join("\n");

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.6;color:#111">
      <h2 style="margin:0 0 16px;font-size:18px">New message from your portfolio contact form</h2>
      <p style="margin:0 0 4px"><strong>Name:</strong> ${safe.name}</p>
      <p style="margin:0 0 4px"><strong>Email:</strong> ${safe.email}</p>
      <p style="margin:0 0 16px"><strong>Subject:</strong> ${safe.subject}</p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0" />
      <p style="margin:0">${safe.message}</p>
    </div>
  `.trim();

  return {
    to,
    from,
    subject: `Portfolio contact — ${payload.subject}`,
    text,
    html,
    replyTo: payload.email,
  };
}

async function sendWithResend(message: EmailMessage): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      delivered: false,
      reason: "not_configured",
      detail: "Resend is not configured.",
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: message.from,
        to: [message.to],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
        html: message.html,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      // Logged server-side only; the visitor sees a generic message.
      console.error(
        `[contact] Resend responded ${response.status}: ${body.slice(0, 300)}`,
      );
      return {
        delivered: false,
        reason: "provider_error",
        detail: "The email provider rejected the message.",
      };
    }

    return { delivered: true, provider: "resend" };
  } catch (error) {
    console.error("[contact] Resend request failed:", error);
    return {
      delivered: false,
      reason: "provider_error",
      detail: "The email provider could not be reached.",
    };
  }
}

async function sendWithSmtp(message: EmailMessage): Promise<DeliveryResult> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const secure =
    process.env.SMTP_SECURE === "true" || (Number.isFinite(port) && port === 465);

  if (!host || !user || !pass) {
    return {
      delivered: false,
      reason: "not_configured",
      detail: "SMTP is not configured.",
    };
  }

  try {
    // Imported lazily so the dependency is only loaded when SMTP is used.
    const nodemailer = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host,
      port: Number.isFinite(port) ? port : 587,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: message.from,
      to: message.to,
      replyTo: message.replyTo,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });

    return { delivered: true, provider: "smtp" };
  } catch (error) {
    console.error("[contact] SMTP send failed:", error);
    return {
      delivered: false,
      reason: "provider_error",
      detail: "The mail server rejected the message.",
    };
  }
}

export function isEmailConfigured(): boolean {
  const resendReady = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim(),
  );
  const smtpReady = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim(),
  );
  return resendReady || smtpReady;
}

export async function sendContactEmail(
  payload: ContactPayload,
): Promise<DeliveryResult> {
  const message = buildMessage(payload);

  if (!message) {
    return {
      delivered: false,
      reason: "not_configured",
      detail:
        "CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL must be set before the form can deliver messages.",
    };
  }

  const preferred = process.env.EMAIL_PROVIDER?.trim().toLowerCase();
  const resendConfigured = Boolean(process.env.RESEND_API_KEY?.trim());
  const smtpConfigured = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS,
  );

  const useSmtp = preferred === "smtp" ? smtpConfigured : !resendConfigured && smtpConfigured;

  if (useSmtp) return sendWithSmtp(message);
  if (resendConfigured) return sendWithResend(message);

  return {
    delivered: false,
    reason: "not_configured",
    detail:
      "No email provider is configured. Set RESEND_API_KEY (recommended) or the SMTP_* variables.",
  };
}
