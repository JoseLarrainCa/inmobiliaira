'use client';

import React, { useEffect } from 'react';

export default function CalendlyEmbed() {
  useEffect(() => {
    // Cargar el script de Calendly
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Limpiar el script cuando el componente se desmonte
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="calendly-wrapper">
      <div className="calendar-header">
        <h2>¿Listo para Encontrar tu Próximo Hogar?</h2>
        <p>Nuestro equipo está aquí para ayudarte en cada paso del camino. Agenda tu asesoría ahora.</p>
      </div>

      <div 
        className="calendly-inline-widget" 
        data-url="https://calendly.com/jose-larrainca?primary_color=5ea54f"
        style={{ minWidth: '320px', height: '700px' }}
      />

      <style jsx>{`
        .calendly-wrapper {
          background: white;
          padding: var(--space-8);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          max-width: 1000px;
          margin: 0 auto;
        }

        .calendar-header {
          text-align: center;
          margin-bottom: var(--space-6);
        }

        .calendar-header h2 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: var(--space-3);
          color: var(--color-primary);
        }

        .calendar-header p {
          font-size: 1.125rem;
          color: var(--color-text-secondary);
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .calendly-inline-widget {
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .calendly-wrapper {
            padding: var(--space-4);
          }

          .calendar-header h2 {
            font-size: 1.75rem;
          }

          .calendar-header p {
            font-size: 1rem;
          }

          .calendly-inline-widget {
            height: 600px !important;
          }
        }
      `}</style>
    </div>
  );
}



