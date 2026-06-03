import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  Fraunces,
  Hanken_Grotesk,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/seo/json-ld";
import { Analytics } from "@/components/seo/analytics";
import { organizationJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";
import { MotionConfigProvider } from "@/components/shared/motion-config-provider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  axes: ["opsz", "wdth"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Immigration Counsel`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Immigration law firm with offices in Brownsville, Houston, Los Angeles, and Monterrey. Practice focused on work visas, family immigration, deportation defense, citizenship, and humanitarian relief.",
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${fraunces.variable} ${jakarta.variable} ${bricolage.variable} ${hanken.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cream text-navy font-body">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-gold focus:px-3 focus:py-2 focus:text-sm focus:text-navy"
        >
          Skip to main content
        </a>
        <MotionConfigProvider>{children}</MotionConfigProvider>
        <JsonLd data={organizationJsonLd()} id="org-ld" />
        <Analytics />
      </body>
    </html>
  );
}
