import { Resend } from "resend";

let cached: Resend | null = null;

export function getResend(): Resend | null {
  if (cached) return cached;
  const key = process.env.RESEND_API_KEY;
  if (!key || key === "placeholder") return null;
  cached = new Resend(key);
  return cached;
}

export const NOTIFICATION_FROM =
  process.env.RESEND_FROM ?? "Pacheco Couceiro <noreply@pachecocouceiro.com>";
export const NOTIFICATION_TO =
  process.env.RESEND_TO ?? "info@pachecocouceiro.com";
