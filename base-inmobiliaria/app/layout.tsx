import { Inter, Playfair_Display } from "next/font/google";
import type { Metadata } from 'next';
import "./globals.css";
import Providers from "./providers";
import { SITE_CONFIG } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.seo.title,
    template: `%s | ${SITE_CONFIG.empresa.nombre}`,
  },
  description: SITE_CONFIG.seo.description,
  keywords: SITE_CONFIG.seo.keywords,
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://ftm.cl',
    siteName: SITE_CONFIG.empresa.nombre,
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
