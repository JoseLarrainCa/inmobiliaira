import React from 'react';
import Link from 'next/link';
import Input from './Input';
import Button from './Button';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const services = [
    { name: 'Injectables', href: '/servicios/injectables' },
    { name: 'Tratamientos Faciales', href: '/servicios/faciales' },
    { name: 'Escultura Corporal', href: '/servicios/corporal' },
    { name: 'Wellness', href: '/servicios/wellness' },
  ];
  
  const info = [
    { name: 'Sobre Nosotros', href: '/nosotros' },
    { name: 'Galería', href: '/galeria' },
    { name: 'Blog', href: '/blog' },
    { name: 'Preguntas Frecuentes', href: '/faq' },
  ];
  
  const legal = [
    { name: 'Política de Privacidad', href: '/privacidad' },
    { name: 'Términos y Condiciones', href: '/terminos' },
  ];
  
  return (
    <footer className="bg-soft-beige">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Column 1: Brand */}
          <div>
            <h3 className="font-heading text-3xl mb-4 text-charcoal">Estética</h3>
            <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
              Realzando tu belleza natural con tratamientos de lujo en un ambiente sereno y profesional.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-charcoal hover:text-accent-primary transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/><path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-charcoal hover:text-accent-primary transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>
          
          {/* Column 2: Services */}
          <div>
            <h4 className="eyebrow mb-6">Servicios</h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-charcoal/70 hover:text-accent-primary transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3: Info */}
          <div>
            <h4 className="eyebrow mb-6">Información</h4>
            <ul className="space-y-3">
              {info.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-charcoal/70 hover:text-accent-primary transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 4: Contact & Newsletter */}
          <div>
            <h4 className="eyebrow mb-6">Contacto</h4>
            <div className="space-y-3 text-sm text-charcoal/70 mb-6">
              <p>Calle Principal 123<br />Ciudad, Estado 12345</p>
              <p>Tel: (123) 456-7890</p>
              <p>Lun - Vie: 9:00 - 18:00<br />Sáb: 10:00 - 16:00</p>
            </div>
            <form className="mt-6">
              <Input
                type="email"
                name="newsletter"
                label="Newsletter"
                placeholder="tu@email.com"
              />
              <Button variant="primary" size="sm" type="submit" className="mt-4">
                Suscribirse
              </Button>
            </form>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-charcoal/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-charcoal/50">
            © {currentYear} Estética. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6">
            {legal.map((item) => (
              <Link key={item.name} href={item.href} className="text-xs text-charcoal/50 hover:text-accent-primary transition-colors">
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



