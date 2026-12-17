import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/overlays.css";

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Din Casa Mare — Cămăși cu altiță, rochii și podoabe cusute manual în Moldova",
  description:
    "Din Casa Mare creează cămăși cu altiță, rochii, ansambluri și podoabe tradiționale moldovenești, lucrate manual de meșterițe din Moldova. Descoperă povestea brandului și pregătește-te pentru lansarea colecției.",
  keywords: [
    "Din Casa Mare",
    "cămăși cu altiță",
    "ie moldovenească",
    "haine tradiționale moldovenești",
    "accesorii tradiționale",
    "port popular moldovenesc",
  ],
  authors: [{ name: "Din Casa Mare" }],
  openGraph: {
    title: "Din Casa Mare — Firul care ne leagă de acasă",
    description:
      "Cămăși cu altiță, rochii și podoabe lucrate manual de meșterițe din Moldova. Ediții limitate, materiale naturale, livrare în toată lumea.",
    type: "website",
    locale: "ro_MD",
    siteName: "Din Casa Mare",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#6A1F2A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
