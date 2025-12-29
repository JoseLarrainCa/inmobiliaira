'use client';

import { useState } from 'react';
import Button from '@/components/Button';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: 'comprar',
    mensaje: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de envío del formulario
    alert('¡Gracias por contactarnos! Te responderemos en menos de 24 horas.');
  };

  return (
    <div className="contacto-page">
      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <h1>Estamos Aquí para Ayudarte</h1>
          <p className="hero-subtitle">Contáctanos y te responderemos en menos de 24 horas</p>
        </div>
      </section>

      {/* Contenido Principal */}
      <section className="main-section">
        <div className="container">
          <div className="content-grid">
            {/* Formulario */}
            <div className="form-container">
              <h2>Envíanos un Mensaje</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nombre">
                    Nombre completo <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    placeholder="Tu nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    Email <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefono">
                    Teléfono <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    placeholder="+56 9 1234 5678"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="asunto">
                    Asunto <span className="required">*</span>
                  </label>
                  <select
                    id="asunto"
                    value={formData.asunto}
                    onChange={(e) => setFormData({ ...formData, asunto: e.target.value })}
                    required
                  >
                    <option value="comprar">Quiero comprar</option>
                    <option value="vender">Quiero vender</option>
                    <option value="consulta">Consulta sobre una propiedad</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="mensaje">Mensaje</label>
                  <textarea
                    id="mensaje"
                    rows={6}
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  />
                </div>

                <Button type="submit" className="submit-btn">
                  Enviar Mensaje
                </Button>
              </form>
            </div>

            {/* Información de Contacto */}
            <div className="info-container">
              <h2>Información de Contacto</h2>
              
              <div className="contact-info">
                <div className="info-item">
                  <div className="info-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Teléfono</h3>
                    <p>+56 2 2345 6789</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>WhatsApp</h3>
                    <p>+56 9 8765 4321</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Email</h3>
                    <p>contacto@inmobiliaria.cl</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Dirección</h3>
                    <p>Av. Providencia 1234, Oficina 501<br />Providencia, Santiago</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Horario</h3>
                    <p>Lunes a Viernes: 9:00 - 18:00<br />Sábados: 10:00 - 14:00</p>
                  </div>
                </div>
              </div>

              {/* Redes Sociales */}
              <div className="social-section">
                <h3>Síguenos</h3>
                <div className="social-links">
                  <a href="#" className="social-link" aria-label="Instagram">
                    <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-link" aria-label="Facebook">
                    <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-link" aria-label="LinkedIn">
                    <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="map-section">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.8976766826!2d-70.61489!3d-33.42635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662cf5c0f7f3c6d%3A0x8d5f8f0c0f7f3c6d!2sAv.%20Providencia%2C%20Providencia%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses!2scl!4v1234567890"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de nuestra oficina"
          />
        </div>
      </section>

      <style jsx>{`
        .contacto-page {
          background: var(--color-bg-primary);
          min-height: 100vh;
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 var(--space-4);
        }

        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
          padding: var(--space-16) 0 var(--space-12);
          text-align: center;
          color: white;
        }

        .hero-section h1 {
          color: white;
          font-size: 3rem;
          margin-bottom: var(--space-4);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          opacity: 0.95;
        }

        /* Main Section */
        .main-section {
          padding: var(--space-16) 0;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-12);
        }

        /* Formulario */
        .form-container {
          background: white;
          padding: var(--space-8);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }

        .form-container h2 {
          font-size: 2rem;
          margin-bottom: var(--space-6);
          color: var(--color-primary);
        }

        .form-group {
          margin-bottom: var(--space-4);
        }

        .form-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: var(--space-2);
        }

        .required {
          color: var(--color-error);
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: var(--space-3);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 1rem;
          font-family: inherit;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(26, 60, 52, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
        }

        .form-container :global(.submit-btn) {
          width: 100%;
          margin-top: var(--space-4);
        }

        /* Info Container */
        .info-container {
          display: flex;
          flex-direction: column;
          gap: var(--space-8);
        }

        .info-container h2 {
          font-size: 2rem;
          margin-bottom: var(--space-6);
          color: var(--color-primary);
        }

        .contact-info {
          background: white;
          padding: var(--space-8);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .info-item {
          display: flex;
          gap: var(--space-4);
          align-items: flex-start;
        }

        .info-icon {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          background: var(--color-primary);
          color: white;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .info-content h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: var(--space-1);
        }

        .info-content p {
          color: var(--color-text-secondary);
          line-height: 1.6;
          margin: 0;
        }

        /* Social Section */
        .social-section {
          background: white;
          padding: var(--space-6);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          text-align: center;
        }

        .social-section h3 {
          font-size: 1.25rem;
          margin-bottom: var(--space-4);
          color: var(--color-primary);
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: var(--space-4);
        }

        .social-link {
          width: 48px;
          height: 48px;
          background: var(--color-bg-secondary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-primary);
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: var(--color-primary);
          color: white;
          transform: translateY(-4px);
        }

        /* Map Section */
        .map-section {
          padding: 0;
        }

        .map-container {
          width: 100%;
          height: 450px;
        }

        .map-container iframe {
          width: 100%;
          height: 100%;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .content-grid {
            grid-template-columns: 1fr;
            gap: var(--space-8);
          }

          .hero-section h1 {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: var(--space-12) 0 var(--space-8);
          }

          .hero-section h1 {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1rem;
          }

          .main-section {
            padding: var(--space-12) 0;
          }

          .form-container,
          .contact-info,
          .social-section {
            padding: var(--space-6);
          }

          .form-container h2,
          .info-container h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}

