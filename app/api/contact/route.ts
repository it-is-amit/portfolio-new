import { profile } from "@/data/profile";

/**
 * Contact form endpoint. Sends the message to Amit's inbox through Resend's HTTP API
 * (https://resend.com/docs/api-reference/emails/send-email) when it is configured:
 *
 *   RESEND_API_KEY      required to send (without it the form falls back to the visitor's email app)
 *   CONTACT_TO_EMAIL    optional, defaults to the email in data/profile.ts
 *   CONTACT_FROM_EMAIL  optional, defaults to Resend's shared test sender, which can only deliver to
 *                       the email the Resend account was created with; use a verified domain otherwise
 */

const LIMITS = { name: 80, email: 160, message: 3000 } as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort flood guard per server instance: 5 messages per address every 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 500) recent.delete(recent.keys().next().value as string);
  return hits.length > MAX_PER_WINDOW;
}

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot: a field people never see. Bots that fill it get a quiet success.
  if (clean(body.company, 200)) return Response.json({ ok: true });

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const message = clean(body.message, LIMITS.message);
  if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return Response.json({ ok: false, error: "not-configured" }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "rate-limited" }, { status: 429 });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio contact <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || profile.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n${name} <${email}>\nSent from the portfolio contact form.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return Response.json({ ok: false, error: "send-failed" }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "send-failed" }, { status: 502 });
  }
}
