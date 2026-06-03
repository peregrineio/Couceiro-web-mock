import { NextResponse, type NextRequest } from "next/server";
import {
  LeadSchema,
  buildNotificationHtml,
  persistLead,
} from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";
import {
  NOTIFICATION_FROM,
  NOTIFICATION_TO,
  getResend,
} from "@/lib/resend";

export const runtime = "nodejs";

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limited = rateLimit(`contact:${ip}`, {
    limit: 5,
    windowMs: 60 * 60 * 1000,
  });
  if (!limited.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions. Please try again later.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil((limited.resetAt - Date.now()) / 1000).toString(),
        },
      },
    );
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = LeadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid form data.", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  const lead = parsed.data;
  const persistResult = await persistLead(lead);
  if (!persistResult.ok) {
    return NextResponse.json(
      { ok: false, error: persistResult.error },
      { status: 500 },
    );
  }

  // Send Resend notification (non-blocking on failure)
  const resend = getResend();
  if (resend) {
    try {
      const { subject, html, text } = buildNotificationHtml(lead);
      await resend.emails.send({
        from: NOTIFICATION_FROM,
        to: [NOTIFICATION_TO],
        replyTo: lead.email,
        subject,
        html,
        text,
      });
    } catch (err) {
      // Logged but not surfaced — the lead is still persisted.
      console.error("[contact] resend send failed", err);
    }
  }

  return NextResponse.json(
    {
      ok: true,
      persisted: persistResult.persisted,
    },
    { status: 200 },
  );
}
