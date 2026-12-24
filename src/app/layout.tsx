import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBar from "@/components/CookieBar";
import HilfeChat from "@/components/HilfeChat";
import { SessionProvider } from "@/components/Providers";
import { SITE } from "@/lib/data";

// IBM Plex liegt lokal im Projekt (SIL Open Font License, siehe src/fonts).
const plex = localFont({
  src: "../fonts/ibm-plex-sans-latin-wght-normal.woff2",
  weight: "100 700",
  variable: "--font-plex",
  display: "swap",
});

const plexCondensed = localFont({
  src: "../fonts/ibm-plex-sans-condensed-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-plex-cond",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "RechnerOnlineKostenlos — Online-Rechner",
    template: "%s | RechnerOnlineKostenlos",
  },
  description:
    "Kostenlose Online-Rechner: Brutto-Netto, Stundenlohn, Rente, Prozent, Mehrwertsteuer, Arbeitszeit und Taschenrechner — kostenlos und ohne Anmeldung, direkt im Browser.",
  keywords: [
    "Online Rechner",
    "Brutto Netto Rechner",
    "Prozentrechner",
    "Mehrwertsteuer Rechner",
    "Arbeitszeitrechner",
    "Taschenrechner online",
  ],
  authors: [{ name: SITE.autor }],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE.name,
    url: SITE.url,
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "RechnerOnlineKostenlos — Kostenlose Online-Rechner für Deutschland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RechnerOnlineKostenlos — Kostenlose Online-Rechner für Deutschland",
    description:
      "Kostenlose Online-Rechner für Gehalt, Rente, Prozent, MwSt. und Zeit — ohne Anmeldung, direkt im Browser.",
    images: [`${SITE.url}/og-image.png`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E5B43",
};

/** Theme vor dem ersten Paint setzen (kein Flackern). Standard: hell. */
const themeScript = `(function(){try{var t=localStorage.getItem('rok-theme');if(t==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){document.documentElement.classList.remove('dark')}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${plex.variable} ${plexCondensed.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-grund text-navy-900 dark:bg-navy-900 dark:text-white">
        <SessionProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieBar />
          <HilfeChat />
        </SessionProvider>
      </body>
    </html>
  );
}
