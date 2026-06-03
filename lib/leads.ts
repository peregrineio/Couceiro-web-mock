import { z } from "zod";
import { getSupabaseAdmin } from "./supabase";

export const TCPA_CONSENT_EN =
  "By submitting this form, you consent to receive calls and text messages from Pacheco Couceiro Law Firm, including via automated technology. Consent is not a condition of any service. Message and data rates may apply.";

export const TCPA_CONSENT_ES =
  "Al enviar este formulario, usted consiente en recibir llamadas y mensajes de texto de Pacheco Couceiro Law Firm, incluyendo mediante tecnología automatizada. El consentimiento no es condición para recibir servicios.";

export const LeadSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  // Backwards-compat for the homepage form which uses a single `name` field.
  name: z.string().min(1).optional(),
  email: z.string().email(),
  phone: z.string().min(7),
  preferredLanguage: z.string().optional(),
  practiceArea: z.string().optional(),
  message: z.string().optional(),
  situation: z.string().optional(),
  preferredOffice: z.string().optional(),
  tcpa: z.literal(true),
  locale: z.enum(["en", "es"]).default("en"),
  sourcePage: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  source: z.string().optional(),
});

export type LeadInput = z.infer<typeof LeadSchema>;

export type LeadPersistResult =
  | { ok: true; id?: string; persisted: boolean }
  | { ok: false; error: string };

export async function persistLead(
  input: LeadInput,
): Promise<LeadPersistResult> {
  const tcpaText = input.locale === "es" ? TCPA_CONSENT_ES : TCPA_CONSENT_EN;
  const fullName =
    input.firstName || input.lastName
      ? `${input.firstName ?? ""} ${input.lastName ?? ""}`.trim()
      : (input.name ?? "");
  const [first, ...rest] = fullName.split(" ");
  const firstName = input.firstName ?? first ?? "";
  const lastName = input.lastName ?? rest.join(" ").trim() ?? "";

  const row = {
    first_name: firstName,
    last_name: lastName,
    email: input.email,
    phone: input.phone,
    preferred_language: input.preferredLanguage ?? input.locale,
    practice_area: input.practiceArea ?? null,
    message: input.message ?? input.situation ?? null,
    preferred_office: input.preferredOffice ?? null,
    tcpa_consent: input.tcpa === true,
    tcpa_consent_timestamp: new Date().toISOString(),
    tcpa_consent_text: tcpaText,
    source: input.source ?? "website",
    source_page: input.sourcePage ?? null,
    utm_source: input.utmSource ?? null,
    utm_medium: input.utmMedium ?? null,
    utm_campaign: input.utmCampaign ?? null,
    status: "new",
  };

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    // Supabase not configured (dev / placeholders) — return ok but flag not persisted
    return { ok: true, persisted: false };
  }
  const { data, error } = await supabase
    .from("leads")
    .insert(row)
    .select("id")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, id: data?.id as string | undefined, persisted: true };
}

export function buildNotificationHtml(input: LeadInput): {
  subject: string;
  html: string;
  text: string;
} {
  const fullName =
    input.firstName || input.lastName
      ? `${input.firstName ?? ""} ${input.lastName ?? ""}`.trim()
      : (input.name ?? "Unknown");
  const subject = `New Consultation Request: ${fullName} — ${input.practiceArea ?? "general"}`;
  const rows = [
    ["Name", fullName],
    ["Email", input.email],
    ["Phone", input.phone],
    ["Preferred language", input.preferredLanguage ?? input.locale],
    ["Practice area", input.practiceArea ?? "—"],
    ["Preferred office", input.preferredOffice ?? "—"],
    ["Locale", input.locale],
    ["Source", input.source ?? "website"],
    ["Source page", input.sourcePage ?? "—"],
    ["UTM source", input.utmSource ?? "—"],
    ["UTM medium", input.utmMedium ?? "—"],
    ["UTM campaign", input.utmCampaign ?? "—"],
    ["Submitted", new Date().toISOString()],
  ];
  const message = input.message ?? input.situation ?? "";
  const tcpaText =
    input.locale === "es" ? TCPA_CONSENT_ES : TCPA_CONSENT_EN;
  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    (message ? `\n\nSituation:\n${message}` : "") +
    `\n\nTCPA consent recorded:\n${tcpaText}`;
  const html = `
    <table style="font-family:DM Sans,Arial,sans-serif;font-size:14px;color:#0D1B3E;width:100%;max-width:560px;border-collapse:collapse">
      <tr><td colspan="2" style="padding:8px 0;border-bottom:1px solid #ddd"><strong style="font-family:Playfair Display,Georgia,serif;font-size:20px">${subject}</strong></td></tr>
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 12px 6px 0;color:#666">${k}</td><td style="padding:6px 0">${v}</td></tr>`,
        )
        .join("")}
      ${message ? `<tr><td colspan="2" style="padding-top:14px"><strong>Situation</strong><br/>${escapeHtml(message)}</td></tr>` : ""}
      <tr><td colspan="2" style="padding-top:14px;color:#666;font-size:12px;border-top:1px solid #ddd"><strong>TCPA consent recorded</strong><br/>${escapeHtml(tcpaText)}</td></tr>
    </table>
  `;
  return { subject, html, text };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
