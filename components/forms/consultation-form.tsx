"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronDown, Send } from "lucide-react";
import { PRACTICE_AREAS } from "@/lib/constants";
import type { Dictionary, Locale } from "@/lib/i18n";
import { OrangeButton } from "@/components/home/_sobremesa/orange-button";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

const FormSchema = z.object({
  name: z.string().min(2, { message: "Required" }),
  email: z.string().email({ message: "Invalid email" }),
  phone: z
    .string()
    .min(7, { message: "Required" })
    .regex(/^[+()\-0-9\s]+$/, { message: "Invalid phone" }),
  practiceArea: z.string().min(1, { message: "Required" }),
  message: z.string().optional(),
  tcpa: z.literal(true, { message: "Required" }),
  hp: z.string().optional(),
});

type FormValues = z.infer<typeof FormSchema>;

const COPY = {
  en: {
    practiceLabel: "How can we help?",
    practicePlaceholder: "Select a situation",
    tcpa:
      "By submitting this form, you consent to receive calls and text messages from Pacheco Couceiro Law Firm, including via automated technology. Consent is not a condition of any service. Message and data rates may apply.",
    disclaimer:
      "Submitting this form does not create an attorney-client relationship.",
    successHead: "Thank you. Marco will reach out within one business day.",
    successSub:
      "If you need to reach us sooner, our 24/7 line is (956) 442-4678.",
  },
  es: {
    practiceLabel: "¿En qué podemos ayudar?",
    practicePlaceholder: "Seleccione una situación",
    tcpa:
      "Al enviar este formulario, autoriza a Pacheco Couceiro Law Firm a contactarle por llamada y mensaje de texto, incluso por medios automatizados. El consentimiento no es condición de servicio. Pueden aplicar tarifas de mensajes y datos.",
    disclaimer:
      "El envío de este formulario no crea una relación abogado-cliente.",
    successHead: "Gracias. Marco se comunicará en un día hábil.",
    successSub:
      "Si necesita contactarnos antes, nuestra línea 24/7 es (956) 442-4678.",
  },
} as const;

const labelClass =
  "font-hanken block text-[10px] font-semibold uppercase tracking-[0.32em] text-coffee-mute mb-2";

const fieldBase = cn(
  "w-full bg-fpaper rounded-[8px] h-12 px-4",
  "font-hanken text-sm text-coffee placeholder:text-coffee-mute/55",
  "ring-1 ring-rule outline-none transition-all duration-200",
  "focus:ring-2 focus:ring-sky focus:bg-fcream",
);

export function ConsultationForm({ locale, dict }: Props) {
  const t = COPY[locale];
  const [submitted, setSubmitted] = useState(false);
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
      await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
    } catch {
      // graceful — UX still confirms.
    }
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col gap-4">
        <h3
          className="text-coffee max-w-[24ch]"
          style={{
            fontFamily: "var(--font-hanken)",
            fontSize: "clamp(1.5rem, 2.6vw, 2rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.020em",
            fontWeight: 500,
          }}
        >
          {t.successHead}
        </h3>
        <p className="font-hanken text-sm text-coffee-soft leading-relaxed max-w-[44ch]">
          {t.successSub}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        {...register("hp")}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {dict.form.name}
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={fieldBase}
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name ? (
            <p className="mt-1 font-hanken text-xs font-semibold text-sky-deep">
              {dict.form.errorRequired}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            {dict.form.email}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={fieldBase}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1 font-hanken text-xs font-semibold text-sky-deep">
              {dict.form.errorRequired}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            {dict.form.phone}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={fieldBase}
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="mt-1 font-hanken text-xs font-semibold text-sky-deep">
              {dict.form.errorRequired}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="practiceArea" className={labelClass}>
            {t.practiceLabel}
          </label>
          <div className="relative">
            <select
              id="practiceArea"
              defaultValue=""
              aria-invalid={Boolean(errors.practiceArea)}
              className={cn(fieldBase, "appearance-none pr-9")}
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
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-coffee-mute"
            />
          </div>
          {errors.practiceArea ? (
            <p className="mt-1 font-hanken text-xs font-semibold text-sky-deep">
              {dict.form.errorRequired}
            </p>
          ) : null}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className={labelClass}>
            {dict.form.message}
          </label>
          <textarea
            id="message"
            rows={4}
            className={cn(fieldBase, "h-auto min-h-[112px] py-3 leading-relaxed")}
            {...register("message")}
          />
        </div>
      </div>

      <label className="mt-1 flex items-start gap-3 font-hanken text-xs text-coffee-soft leading-relaxed">
        <input
          type="checkbox"
          className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded-[4px] border-0 ring-1 ring-rule-strong accent-sky focus:ring-2 focus:ring-sky"
          aria-invalid={Boolean(errors.tcpa)}
          {...register("tcpa")}
        />
        <span>
          {t.tcpa}
          {errors.tcpa ? (
            <span className="ml-1 font-semibold text-sky-deep">*</span>
          ) : null}
        </span>
      </label>

      <p className="font-hanken text-xs italic text-coffee-mute">
        {t.disclaimer}
      </p>

      <OrangeButton type="submit" size="lg" tone="sky" className="w-full" disabled={isSubmitting}>
        <Send className="h-4 w-4" strokeWidth={2} />
        {isSubmitting ? dict.form.submitting : dict.form.submit}
      </OrangeButton>
    </form>
  );
}
