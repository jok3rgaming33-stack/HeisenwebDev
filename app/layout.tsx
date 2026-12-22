import type { Metadata } from "next";
import { Cinzel, Source_Sans_3, JetBrains_Mono, Caveat } from "next/font/google";
import { SiteInteractive } from "@/components/site-interactive";
import "./globals.css";

const display = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const script = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.heisenweb.fr"),
  alternates: { canonical: "/" },
  title: "HeisenWeb — Développeur full-stack | Conception & développement web",
  description:
    "Page vitrine HeisenWeb. Conception et développement d'applications web full-stack sur mesure : boutiques, admin, messagerie, paiements, PWA.",
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "HeisenWeb",
  },
  openGraph: {
    title: "HeisenWeb — Développeur full-stack",
    description: "Des produits web solides, élégants et prêts pour la production.",
    url: "/",
    siteName: "HeisenWeb",
    type: "website",
    locale: "fr_FR",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${body.variable} ${mono.variable} ${script.variable} h-full antialiased`}
    >
      <body className="noise min-h-screen bg-[#0b0c09] text-[#e6dcc4]">
        <SiteInteractive>{children}</SiteInteractive>
      </body>
    </html>
  );
}
