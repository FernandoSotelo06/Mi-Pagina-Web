import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AppProvider } from "@/components/AppProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Toast } from "@/components/Toast";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-slogan",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.shortName} — Software Engineer & UI/UX Designer`,
  description:
    "Portafolio profesional de Fernando Adrián Sotelo Afa. Ingeniería de Software (UTP), Diseño UI/UX, desarrollo web fullstack, Power BI y agentes de IA.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Fernando Sotelo",
    "Software Engineer",
    "UI/UX Designer",
    "Next.js",
    "TypeScript",
    "Figma",
    "Power BI",
  ],
  openGraph: {
    title: `${PROFILE.shortName} — Software Engineer & UI/UX Designer`,
    description:
      "Ingeniería de Software, Sistemas de Diseño UI/UX, desarrollo web fullstack y Power BI.",
    url: PROFILE.siteUrl,
    siteName: PROFILE.shortName,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    url: PROFILE.siteUrl,
    jobTitle: "Software Engineer & UI/UX Designer",
    email: `mailto:${PROFILE.email}`,
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    knowsLanguage: ["es", "en"],
  };

  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.querySelector(\'meta[name="color-scheme"]\').content=localStorage.getItem("color-scheme")??"light dark";}catch{}',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        <AppProvider>
          <ScrollProgress />
          {children}
          <Toast />
        </AppProvider>
      </body>
    </html>
  );
}
