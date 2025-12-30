'use client';

import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePathname } from 'next/navigation';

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  return (
    <html lang="es-CL">
      <head>
        <title>Produncan - Propiedades en Venta y Arriendo</title>
        <meta name="description" content="Encuentra tu próxima propiedad en Chile. Casas, departamentos y terrenos en las mejores zonas. Más de 15 años de experiencia." />
        <meta name="keywords" content="propiedades, inmobiliaria, casas, departamentos, chile, santiago" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
        suppressHydrationWarning
      >
        <Navbar initialTransparent={isHomePage} />
        <main className={!isHomePage ? "pt-[90px]" : ""}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
