'use client';

import CalendlyEmbed from '@/components/scheduling/CalendlyEmbed';
import ContactForm from '@/components/ContactForm';

export default function ContactSection() {
  return (
    <>
      {/* CTA - Calendly */}
      <section id="contacto" className="cta-section">
        <div className="container">
          <CalendlyEmbed />
        </div>
      </section>

      {/* Formulario de Contacto - Preguntas Específicas */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-form-header">
            <h2>¿Tienes una Pregunta Específica?</h2>
            <p className="text-secondary">
              Si prefieres enviarnos un mensaje, completa el siguiente formulario y te responderemos pronto.
            </p>
          </div>
          <div className="contact-form-wrapper-home">
            <ContactForm />
          </div>
        </div>
      </section>

      <style jsx>{`
        .cta-section {
          background: var(--color-bg-secondary);
          padding: var(--space-16) 0;
        }

        .contact-form-section {
          background: white;
          padding: var(--space-16) 0;
        }

        .contact-form-header {
          text-align: center;
          margin-bottom: var(--space-8);
        }

        .contact-form-header h2 {
          font-size: 2.5rem;
          margin-bottom: var(--space-3);
          color: var(--color-primary);
        }

        .contact-form-header .text-secondary {
          font-size: 1.125rem;
          max-width: 700px;
          margin: 0 auto;
        }

        .contact-form-wrapper-home {
          max-width: 600px;
          margin: 0 auto;
        }
      `}</style>
    </>
  );
}

