'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from './Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: isHomePage ? '#servicios' : '/#servicios' },
    { name: 'Nosotros', href: isHomePage ? '#nosotros' : '/#nosotros' },
    { name: 'Galería', href: isHomePage ? '#galeria' : '/#galeria' },
    { name: 'Contacto', href: '/contacto' },
  ];
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      setIsMobileMenuOpen(false);
    }
  };
  
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-off-white shadow-sm' : 'bg-transparent'
        }`}
      >
        <nav className="container-custom py-4 md:py-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-heading text-2xl md:text-3xl text-charcoal">
            Estética
          </Link>
          
          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm uppercase tracking-wide text-charcoal hover:text-accent-primary transition-colors duration-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="primary" size="sm" href="/contacto">
              Reservar Cita
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center space-y-1.5"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-charcoal transition-transform duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-charcoal transition-opacity duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-charcoal transition-transform duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </nav>
      </header>
      
      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-soft-beige transition-transform duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={(e) => {
                handleNavClick(e, item.href);
                if (!item.href.startsWith('#')) {
                  setIsMobileMenuOpen(false);
                }
              }}
              className="font-heading text-4xl text-charcoal hover:text-accent-primary transition-colors duration-300"
            >
              {item.name}
            </Link>
          ))}
          <Button
            variant="primary"
            size="lg"
            href="/contacto"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Reservar Cita
          </Button>
        </div>
      </div>
    </>
  );
};

export default Header;

