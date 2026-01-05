'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface ProvidersProps {
  children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  return (
    <>
      <Navbar initialTransparent={isHomePage} />
      <main className={!isHomePage ? "pt-[90px]" : ""}>{children}</main>
      <Footer />
    </>
  );
}

