import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Pinyon_Script } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

// Font Configurations
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clínica Estética Premium | Belleza Natural",
  description: "Tratamientos estéticos de lujo para realzar tu belleza natural. Injectables, cuidado de la piel y wellness en un ambiente sereno.",
  keywords: ["estética", "belleza", "botox", "tratamientos faciales", "med spa"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${dmSans.variable} ${pinyonScript.variable}`}>
      <body>
        <a href="#main-content" className="skip-to-main">
          Saltar al contenido principal
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

