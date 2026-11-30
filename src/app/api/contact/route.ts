import { validateContact } from "@/lib/contact";

/**
 * Contact form endpoint (Web-standard Request/Response only — Workers-safe).
 *
 * Stub behavior: validates input, then forwards it as JSON to CONTACT_WEBHOOK_URL
 * if configured (e.g. a Slack/Discord/Formspree/Resend relay). Without that env
 * var it responds 501 so the client falls back to opening a `mailto:` draft.
 */
export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  const { data, errors } = validateContact(body as Record<string, unknown>);
  if (!data) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return Response.json(
      { ok: false, error: "Contact delivery is not configured.", fallback: "mailto" },
      { status: 501 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, source: "portfolio", sentAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch {
    return Response.json(
      { ok: false, error: "Could not deliver message.", fallback: "mailto" },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
