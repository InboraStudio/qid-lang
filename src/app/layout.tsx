import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { SITE, SITE_URL } from "@/content/site";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteShell } from "@/components/site-shell";
import { TooltipProvider } from "@/components/ui/overlays";
import { JsonLd } from "@/components/json-ld";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.fullName} — Declarative UI to Native C99`,
    template: `%s | ${SITE.name} Language`,
  },
  description: SITE.description,
  keywords: [
    "QID",
    ".qid",
    "Quin Interface Design",
    "Quin OS",
    "QuinLand",
    "Inbora Studio",
    "declarative UI language",
    "AOT C99 UI",
    "native UI compiler",
    "qidc",
    "libqid",
    "declarative 3D UI",
  ],
  authors: [{ name: SITE.author, url: SITE.orgUrl }],
  creator: SITE.creator,
  publisher: SITE.author,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE.fullName,
    title: `${SITE.fullName} — Declarative UI to Native C99`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.fullName} — Declarative UI to Native C99`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: SITE.author,
        url: SITE.orgUrl,
        founder: { "@type": "Person", name: SITE.creator },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.fullName,
        description: SITE.description,
        publisher: { "@id": `${SITE_URL}/#org` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/reference?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ComputerLanguage",
        "@id": `${SITE_URL}/#language`,
        name: "QID (Quin Interface Design)",
        alternateName: ".qid",
        description: SITE.description,
        url: SITE_URL,
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground">
        <JsonLd data={siteJsonLd} />
        <ThemeProvider>
          <TooltipProvider delayDuration={200}>
            <SiteShell>{children}</SiteShell>
            <Toaster position="bottom-right" theme="system" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
