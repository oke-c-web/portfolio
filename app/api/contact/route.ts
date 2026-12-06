import { NextResponse } from "next/server";

import { validateContact } from "@/lib/contact";
import { isEmailConfigured, sendContactEmail } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rate-limit";

// nodemailer needs the Node.js runtime (not Edge).
export const runtime = "nodejs";
// Never cache a form submission.
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  // 1. Cheap guard against oversized payloads.
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "That message is too large to send." },
      { status: 413 },
    );
  }

  // 2. Parse the body defensively.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Expected a JSON request body." },
      { status: 400 },
    );
  }

  // 3. Rate limit per IP: 5 messages per 10 minutes.
  const limit = checkRateLimit(clientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many messages from this connection. Please try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      },
    );
  }

  // 4. Validate with the same rules the browser uses.
  const { values, errors, isValid } = validateContact(body);
  if (!isValid) {
    return NextResponse.json(
      { ok: false, message: "Please fix the highlighted fields.", errors },
      { status: 400 },
    );
  }

  // 5. Honeypot: silently accept so bots do not learn the field is a trap.
  if (values.website) {
    return NextResponse.json({ ok: true, message: "Message received." });
  }

  // 6. Report missing configuration honestly instead of faking success.
  if (!isEmailConfigured()) {
    console.error(
      "[contact] Submission received but no email provider is configured. " +
        "Set RESEND_API_KEY (recommended) or SMTP_* plus CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL.",
    );
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message:
          "The contact form is not connected to an email service yet. Please use the GitHub link to get in touch.",
      },
      { status: 503 },
    );
  }

  // 7. Deliver.
  const result = await sendContactEmail(values);

  if (!result.delivered) {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "Your message could not be delivered right now. Please try again later or reach out on GitHub.",
      },
      { status: result.reason === "not_configured" ? 503 : 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks — your message was sent. I'll get back to you soon.",
  });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Use POST to submit the contact form." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
