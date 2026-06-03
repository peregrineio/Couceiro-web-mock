import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";

export default async function ShellLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  return (
    <div className="sobremesa-scope flex flex-1 flex-col">
      <Navbar locale={locale} dict={dict} />
      <main id="main" className="flex-1">{children}</main>
      <Footer locale={locale} dict={dict} />
      <WhatsAppFloat
        label={
          locale === "es"
            ? "Chatea con nosotros por WhatsApp"
            : "Chat with us on WhatsApp"
        }
      />
      <CookieBanner dict={dict} />
    </div>
  );
}
