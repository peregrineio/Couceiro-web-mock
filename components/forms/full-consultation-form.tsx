"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronDown, Send } from "lucide-react";
import { OFFICES, PRACTICE_AREAS } from "@/lib/constants";
import type { Dictionary, Locale } from "@/lib/i18n";
import { GoldButton } from "@/components/ui/gold-button";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
  dict: Dictionary;
  variant?: "light" | "dark";
  className?: string;
  /** Hide the heading inside the card — useful when the page renders its own heading */
  withoutHeading?: boolean;
  endpoint?: string;
};

const LANG_OPTIONS = [
  { value: "english", labelEn: "English", labelEs: "Inglés" },
  { value: "spanish", labelEn: "Spanish", labelEs: "Español" },
  { value: "french", labelEn: "French", labelEs: "Francés" },
  { value: "italian", labelEn: "Italian", labelEs: "Italiano" },
];

const FormSchema = z.object({
  firstName: z.string().min(1, { message: "Required" }),
  lastName: z.string().min(1, { message: "Required" }),
  email: z.string().email({ message: "Invalid email" }),
  phone: z.string().min(7, { message: "Required" }),
  preferredLanguage: z.string().min(1, { message: "Required" }),
  practiceArea: z.string().min(1, { message: "Required" }),
  preferredOffice: z.string().min(1, { message: "Required" }),
  situation: z.string().optional(),
  tcpa: z.literal(true, { message: "Required" }),
  hp: z.string().optional(),
});

type FormValues = z.infer<typeof FormSchema>;

const COPY = {
  en: {
    heading: "Free Consultation Request",
    intro:
      "Tell us a little about your situation. We respond within one business day.",
    firstName: "First name",
    lastName: "Last name",
    preferredLanguage: "Preferred language",
    practiceArea: "How can we help?",
    practicePlaceholder: "Select a practice area",
    other: "Other / I'm not sure yet",
    preferredOffice: "Preferred office",
    officePlaceholder: "Select an office",
    situation: "Tell us about your situation (optional)",
    tcpa:
      "By submitting this form, you consent to receive calls and text messages from Pacheco Couceiro Law Firm, including via automated technology. Consent is not a condition of any service. Message and data rates may apply.",
    disclaimer:
      "Submitting this form does not create an attorney-client relationship. Information submitted is protected but not privileged until a formal engagement is established.",
    submit: "Submit request",
    submitting: "Sending…",
    success:
      "Thank you. A member of our team will reach out within one business day.",
  },
  es: {
    heading: "Solicitud de Consulta Gratis",
    intro:
      "Cuéntenos un poco sobre su situación. Respondemos en un día hábil.",
    firstName: "Nombre",
    lastName: "Apellido",
    preferredLanguage: "Idioma preferido",
    practiceArea: "¿En qué podemos ayudar?",
    practicePlaceholder: "Seleccione un área de práctica",
    other: "Otro / aún no estoy seguro",
    preferredOffice: "Oficina preferida",
    officePlaceholder: "Seleccione una oficina",
    situation: "Cuéntenos sobre su situación (opcional)",
    tcpa:
      "Al enviar este formulario, usted consiente en recibir llamadas y mensajes de texto de Pacheco Couceiro Law Firm, incluyendo mediante tecnología automatizada. El consentimiento no es condición para recibir servicios.",
    disclaimer:
      "El envío de este formulario no crea una relación abogado-cliente. La información enviada está protegida pero no privilegiada hasta que se establezca una representación formal.",
    submit: "Enviar solicitud",
    submitting: "Enviando…",
    success:
      "Gracias. Un miembro de nuestro equipo se comunicará en un día hábil.",
  },
} as const;

export function FullConsultationForm({
  locale,
  dict,
  variant = "light",
  className,
  withoutHeading,
  endpoint = "/api/contact",
}: Props) {
  const t = COPY[locale];
  const [submitted, setSubmitted] = useState(false);
  const dark = variant === "dark";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { tcpa: undefined as unknown as true },
  });

  const onSubmit = async (data: FormValues) => {
    if (data.hp) return;
    try {
      await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
    } catch {
      // intentionally ignored until API is built
    }
    setSubmitted(true);
    reset();
  };

  const labelClass = cn(
    "text-[11px] uppercase tracking-[0.28em] font-medium",
    dark ? "text-cream/80" : "text-navy/80",
  );
  const fieldClass = cn(
    "h-12 w-full rounded-lg border bg-white px-4 text-sm transition-colors placeholder:text-text-gray/60 focus:outline-none focus:ring-2 focus:ring-gold/40",
    dark
      ? "border-cream/15 bg-cream/[0.04] text-cream placeholder:text-cream/40"
      : "border-navy/15 text-navy",
  );

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-2xl border p-8 text-center",
          dark
            ? "border-gold/30 bg-cream/5 text-cream"
            : "border-gold/30 bg-cream text-navy",
          className,
        )}
      >
        <p className="font-display text-2xl text-gold">{t.success}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "rounded-2xl border bg-white p-6 lg:p-8 shadow-[0_24px_60px_-32px_rgba(13,27,62,0.35)]",
        dark ? "border-cream/10 bg-cream/[0.04]" : "border-navy/8",
        "border-t-4 border-t-gold",
        className,
      )}
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        {...register("hp")}
      />

      {withoutHeading ? null : (
        <header className="mb-6">
          <h2
            className={cn(
              "font-display text-2xl",
              dark ? "text-cream" : "text-navy",
            )}
          >
            {t.heading}
          </h2>
          <p
            className={cn(
              "mt-1 text-sm",
              dark ? "text-cream/70" : "text-text-gray",
            )}
          >
            {t.intro}
          </p>
        </header>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="firstName" className={labelClass}>
            {t.firstName}
          </label>
          <input
            id="firstName"
            type="text"
            autoComplete="given-name"
            className={fieldClass}
            {...register("firstName")}
          />
          {errors.firstName ? (
            <p className="text-xs text-danger">{dict.form.errorRequired}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="lastName" className={labelClass}>
            {t.lastName}
          </label>
          <input
            id="lastName"
            type="text"
            autoComplete="family-name"
            className={fieldClass}
            {...register("lastName")}
          />
          {errors.lastName ? (
            <p className="text-xs text-danger">{dict.form.errorRequired}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className={labelClass}>
            {dict.form.email}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-xs text-danger">{dict.form.errorRequired}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className={labelClass}>
            {dict.form.phone}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="text-xs text-danger">{dict.form.errorRequired}</p>
          ) : null}
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <span className={labelClass}>{t.preferredLanguage}</span>
          <div className="flex flex-wrap gap-2 pt-1">
            {LANG_OPTIONS.map((l) => (
              <label
                key={l.value}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs",
                  dark
                    ? "border-cream/15 text-cream/80 hover:border-gold"
                    : "border-navy/15 text-navy/80 hover:border-gold",
                )}
              >
                <input
                  type="radio"
                  value={l.value}
                  className="accent-gold"
                  {...register("preferredLanguage")}
                />
                {locale === "es" ? l.labelEs : l.labelEn}
              </label>
            ))}
          </div>
          {errors.preferredLanguage ? (
            <p className="text-xs text-danger">{dict.form.errorRequired}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="practiceArea" className={labelClass}>
            {t.practiceArea}
          </label>
          <div className="relative">
            <select
              id="practiceArea"
              defaultValue=""
              className={cn(fieldClass, "appearance-none pr-9")}
              {...register("practiceArea")}
            >
              <option value="" disabled>
                {t.practicePlaceholder}
              </option>
              {PRACTICE_AREAS.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {locale === "es" ? p.situation_es : p.situation_en}
                </option>
              ))}
              <option value="other">{t.other}</option>
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/50"
            />
          </div>
          {errors.practiceArea ? (
            <p className="text-xs text-danger">{dict.form.errorRequired}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="preferredOffice" className={labelClass}>
            {t.preferredOffice}
          </label>
          <div className="relative">
            <select
              id="preferredOffice"
              defaultValue=""
              className={cn(fieldClass, "appearance-none pr-9")}
              {...register("preferredOffice")}
            >
              <option value="" disabled>
                {t.officePlaceholder}
              </option>
              {OFFICES.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.city}
                  {o.country ? `, ${o.country}` : `, ${o.state}`}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/50"
            />
          </div>
          {errors.preferredOffice ? (
            <p className="text-xs text-danger">{dict.form.errorRequired}</p>
          ) : null}
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="situation" className={labelClass}>
            {t.situation}
          </label>
          <textarea
            id="situation"
            rows={4}
            className={cn(fieldClass, "h-auto py-3")}
            {...register("situation")}
          />
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-text-gray">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-navy/30 text-gold focus:ring-gold/40"
          {...register("tcpa")}
        />
        <span>
          {t.tcpa}
          {errors.tcpa ? <span className="ml-1 text-danger">*</span> : null}
        </span>
      </label>

      <p className="mt-4 text-[11px] leading-relaxed text-text-gray">
        {t.disclaimer}
      </p>

      <div className="mt-6">
        <GoldButton
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          <Send className="h-4 w-4" />
          {isSubmitting ? t.submitting : t.submit}
        </GoldButton>
      </div>
    </form>
  );
}
