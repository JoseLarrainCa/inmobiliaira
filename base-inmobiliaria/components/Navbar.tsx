'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Button from './Button';

interface NavbarProps {
  initialTransparent?: boolean;
}

export default function Navbar({ initialTransparent = false }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const pathname = usePathname();

  useEffect(() => {
    // Establece el estado inicial basado en initialTransparent
    setIsScrolled(!initialTransparent || window.scrollY > 50);

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        // Si es initialTransparent, vuelve a ser transparente al hacer scroll up
        setIsScrolled(!initialTransparent);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [initialTransparent]);

  // Función para hacer scroll suave a una sección
  const scrollToSection = (sectionId: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false); // Cerrar menú móvil si está abierto

    // Si estamos en la página principal, hacer scroll suave
    if (pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        const navbar = document.querySelector('.navbar') as HTMLElement;
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        const offset = navbarHeight;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      // Si estamos en otra página, navegar a home con hash
      window.location.href = `/#${sectionId}`;
    }
  };

  // Manejar scroll después de navegar con hash
  useEffect(() => {
    if (pathname === '/' && window.location.hash) {
      const hash = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          const navbar = document.querySelector('.navbar') as HTMLElement;
          const navbarHeight = navbar ? navbar.offsetHeight : 80;
          const offset = navbarHeight;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [pathname]);

  // Scroll spy: detectar sección activa en viewport
  useEffect(() => {
    if (pathname !== '/') return;

    const sections = ['propiedades', 'servicios', 'testimonios', 'nuestro-equipo', 'contacto'];
    const observers: IntersectionObserver[] = [];

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(sectionId);
            }
          });
        },
        {
          threshold: 0.3,
          rootMargin: '-100px 0px -50% 0px'
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [pathname]);

  const navLinks = [
    { href: '/propiedades', label: 'Propiedades', sectionId: null, isPage: true },
    { href: '/#servicios', label: 'Servicios', sectionId: 'servicios', isPage: false },
    { href: '/#testimonios', label: 'Testimonios', sectionId: 'testimonios', isPage: false },
    { href: '/#nuestro-equipo', label: 'Nuestro Equipo', sectionId: 'nuestro-equipo', isPage: false },
    { href: '/blog', label: 'Blog', sectionId: null, isPage: true },
    { href: '/#contacto', label: 'Contacto', sectionId: 'contacto', isPage: false },
  ];

  // Estilos condicionales basados en isScrolled y initialTransparent
  const navbarBackground = (initialTransparent && !isScrolled) ? 'transparent' : 'rgba(26, 60, 52, 0.88)';
  const navbarBorder = (initialTransparent && !isScrolled) ? 'none' : '1px solid rgba(255, 255, 255, 0.1)';
  const navbarBoxShadow = (initialTransparent && !isScrolled) ? 'none' : '0 4px 12px rgba(0, 0, 0, 0.3)';

  return (
    <nav className="navbar" style={{
      background: navbarBackground,
      borderBottom: navbarBorder,
      boxShadow: navbarBoxShadow,
    }}>
      <div className="container">
        <div className="navbar-content">
          <Link href="/" className="text-white font-bold text-2xl hover:text-white" style={{ fontFamily: 'var(--font-heading)', textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)' }}>
            <span>InmoChile</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              link.isPage ? (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="nav-link-desktop text-white font-medium"
                  style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.8)' }}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => link.sectionId && scrollToSection(link.sectionId, e)}
                  className={`nav-link-desktop text-white font-medium cursor-pointer ${activeSection === link.sectionId ? 'active' : ''}`}
                  style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.8)' }}
                >
                  {link.label}
                </a>
              )
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="/#contacto"
              onClick={(e) => scrollToSection('contacto', e)}
              className="navbar-cta px-6 py-2 border-2 border-white text-white font-semibold rounded-lg transition-all cursor-pointer inline-block"
            >
              Contactar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.8))' }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col gap-4 py-6 mt-4 border-t border-white/20 bg-black/80 backdrop-blur-md rounded-lg px-4">
            {navLinks.map((link) => (
              link.isPage ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="mobile-nav-link text-white font-medium py-2 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (link.sectionId) {
                      scrollToSection(link.sectionId, e);
                    }
                  }}
                  className="mobile-nav-link text-white font-medium py-2 transition-colors cursor-pointer"
                >
                  {link.label}
                </a>
              )
            ))}
            <a
              href="/#contacto"
              onClick={(e) => scrollToSection('contacto', e)}
              className="navbar-cta-mobile w-full text-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg transition-all cursor-pointer"
            >
              Contactar
            </a>
          </div>
        )}
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          padding: 1.5rem 0;
          transition: all 0.3s ease-in-out;
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        /* Estilos para links de navegación en desktop */
        .nav-link-desktop {
          position: relative;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
        }

        .nav-link-desktop::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #fbbf24, #f59e0b);
          transition: width 0.3s ease;
        }

        .nav-link-desktop:hover {
          color: #fbbf24 !important;
        }

        .nav-link-desktop:hover::after {
          width: 100%;
        }

        .nav-link-desktop.active {
          color: var(--color-secondary, #d4b896) !important;
        }

        .nav-link-desktop.active::after {
          width: 100%;
          background: var(--color-secondary, #d4b896);
        }

        @keyframes slideIn {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        /* Estilos para botón CTA en desktop */
        .navbar-cta {
          position: relative;
          overflow: hidden;
        }

        .navbar-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.15);
          transition: left 0.3s ease;
        }

        .navbar-cta:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: #fbbf24;
          color: #fbbf24;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3);
        }

        .navbar-cta:hover::before {
          left: 100%;
        }

        /* Estilos para links de navegación en móvil */
        .mobile-nav-link {
          position: relative;
          padding-left: 1rem;
          transition: all 0.3s ease;
        }

        .mobile-nav-link::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 2px;
          background: #fbbf24;
          transition: width 0.3s ease;
        }

        .mobile-nav-link:hover {
          color: #fbbf24 !important;
          padding-left: 1.5rem;
        }

        .mobile-nav-link:hover::before {
          width: 4px;
        }

        /* Estilos para botón CTA en móvil */
        .navbar-cta-mobile:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: #fbbf24;
          color: #fbbf24;
          transform: scale(1.02);
        }
      `}</style>
    </nav>
  );
}

