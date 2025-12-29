'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Columna 1: Empresa */}
          <div className="footer-column">
            <h3 className="footer-title">PRO DUNCAN LANDS</h3>
            <p className="footer-text">
              Más de 15 años conectando familias con propiedades excepcionales en Chile.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Instagram">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                  <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21.593 7.203a2.394 2.394 0 0 0-1.701-1.701C18.289 5 12 5 12 5s-6.289 0-7.892.502a2.394 2.394 0 0 0-1.701 1.701C2 8.711 2 12 2 12s0 3.289.502 4.801a2.394 2.394 0 0 0 1.701 1.701C5.711 19 12 19 12 19s6.289 0 7.892-.502a2.394 2.394 0 0 0 1.701-1.701C22 15.289 22 12 22 12s0-3.289-.507-4.797zm-9.593 9.394V7.403l5.448 4.004-5.448 4.004z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Columna 2: Contacto */}
          <div className="footer-column">
            <h4 className="footer-heading">CONTÁCTANOS</h4>
            <ul className="footer-contact">
              <li>
                <svg className="footer-icon" fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                Ruta 225, Km 40,3 - Ensenada
              </li>
              <li>
                <svg className="footer-icon" fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                Los Laureles 1110, Vitacura, Santiago
              </li>
              <li>
                <svg className="footer-icon" fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                Avenida Gramado 1100, Puerto Varas
              </li>
              <li>
                <svg className="footer-icon" fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <a href="tel:+56978066038">Llámanos +569 7806 6038</a>
              </li>
              <li>
                <svg className="footer-icon" fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <a href="https://wa.me/56993058903" target="_blank" rel="noopener noreferrer">Whatsapp +569 9305 8903</a>
              </li>
              <li>
                <svg className="footer-icon" fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <a href="mailto:info@produncan.cl">info@produncan.cl</a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Páginas */}
          <div className="footer-column">
            <h4 className="footer-heading">PÁGINAS</h4>
            <ul className="footer-links">
              <li><Link href="/vender">Vende tu Propiedad con Produncan</Link></li>
              <li><Link href="/propiedades-favoritas">Propiedades favoritas</Link></li>
              <li><Link href="/faq">Preguntas frecuentes (FAQ)</Link></li>
              <li><Link href="/servicios-legales">Servicios Legales</Link></li>
              <li><Link href="/asesoria-proyectos-rurales">Asesoría en Proyectos Inmobiliarios Rurales</Link></li>
              <li><Link href="/real-estate-brokerage-chile">Real Estate Brokerage in Chile</Link></li>
              <li><Link href="/conoce-chile">Conoce Chile Interactívamente</Link></li>
              <li><Link href="/blog">El Blog de Duncan</Link></li>
              <li><Link href="/invertir-patagonia">Invertir en la Patagonia Chilena</Link></li>
              <li><Link href="/trabaja-con-nosotros">Trabaja con Nosotros</Link></li>
              <li><Link href="/quienes-somos">Quienes Somos</Link></li>
              <li><Link href="/contacto">Contacto</Link></li>
            </ul>
          </div>

          {/* Columna 4: Newsletter */}
          <div className="footer-column footer-column-newsletter">
            <h4 className="footer-heading">NEWSLETTER</h4>
            <p className="footer-text">
              Sé el primero en enterarte de todas las novedades y proyectos que Produncan tiene para ti!
            </p>
            <form className="footer-newsletter">
              <div className="newsletter-row">
                <input type="text" placeholder="Nombre" className="newsletter-input" />
                <input type="text" placeholder="Apellido" className="newsletter-input" />
              </div>
              <div className="newsletter-row newsletter-row-last">
                <input type="tel" placeholder="Celular" className="newsletter-input" />
                <button type="submit" className="newsletter-button">SUSCRIBIR</button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Produncan. Todos los derechos reservados.
          </p>
          <p className="footer-disclaimer">
            Los precios y disponibilidad de las propiedades están sujetos a cambios sin previo aviso.
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--color-bg-dark);
          color: var(--color-text-inverse);
          padding: var(--space-16) 0 var(--space-8);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-8);
          margin-bottom: var(--space-8);
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .footer-column-newsletter {
          min-width: 0;
        }

        .footer-title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-secondary);
          margin-bottom: var(--space-2);
        }

        .footer-heading {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: var(--space-2);
          color: white;
        }

        .footer-text {
          color: var(--color-text-tertiary);
          line-height: 1.6;
        }

        .footer-social {
          display: flex;
          gap: var(--space-3);
          margin-top: var(--space-2);
        }

        .social-link {
          color: var(--color-text-tertiary);
          transition: color var(--transition-base);
        }

        .social-link:hover {
          color: var(--color-secondary);
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .footer-links a {
          color: var(--color-text-tertiary);
          text-decoration: none;
          transition: color var(--transition-base);
        }

        .footer-links a:hover {
          color: var(--color-secondary);
        }

        .footer-contact {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          color: var(--color-text-tertiary);
          font-size: 0.875rem;
        }

        .footer-contact li {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .footer-contact a {
          color: var(--color-text-tertiary);
          text-decoration: none;
          transition: color var(--transition-base);
        }

        .footer-contact a:hover {
          color: var(--color-secondary);
        }

        .footer-icon {
          display: inline-block;
          vertical-align: middle;
          margin-right: 0.25rem;
          color: var(--color-text-tertiary);
          flex-shrink: 0;
          margin-top: 0.125rem;
        }

        .footer-newsletter {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          margin-top: var(--space-4);
          width: 100%;
        }

        .newsletter-row {
          display: flex;
          gap: var(--space-2);
          width: 100%;
        }

        .newsletter-row-last {
          align-items: stretch;
        }

        .newsletter-input {
          flex: 1;
          padding: var(--space-2) var(--space-3);
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          color: white;
          font-size: 0.875rem;
          min-width: 0;
        }

        .newsletter-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .newsletter-input:focus {
          outline: none;
          border-color: var(--color-secondary);
        }

        .newsletter-button {
          padding: var(--space-2) var(--space-4);
          background: var(--color-secondary);
          color: var(--color-text-primary);
          border: none;
          border-radius: 4px;
          font-weight: 600;
          cursor: pointer;
          transition: background var(--transition-base);
          white-space: nowrap;
          flex-shrink: 0;
        }

        .newsletter-button:hover {
          background: var(--color-secondary-light);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: var(--space-6);
          text-align: center;
        }

        .footer-copyright {
          color: var(--color-text-tertiary);
          font-size: 0.875rem;
          margin-bottom: var(--space-2);
        }

        .footer-disclaimer {
          color: var(--color-text-tertiary);
          font-size: 0.75rem;
          opacity: 0.7;
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .footer {
            padding: var(--space-12) 0 var(--space-6);
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--space-6);
          }

          .newsletter-row {
            flex-direction: column;
          }

          .newsletter-button {
            width: 100%;
          }
        }
      `}</style>
    </footer>
  );
}
