'use client';

import { useState } from 'react';
import Button from '@/components/Button';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    mensaje: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de envío del formulario
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
    // Reset form
    setFormData({
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      mensaje: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  return (
    <div className="contact-form-wrapper">
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-row-top">
            <div className="form-group">
              <label htmlFor="nombre">
                Nombre <span className="required">*</span>
              </label>
              <input
                type="text"
                id="nombre"
                placeholder="Tu nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="apellido">
                Apellido <span className="required">*</span>
              </label>
              <input
                type="text"
                id="apellido"
                placeholder="Tu apellido"
                value={formData.apellido}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row-middle">
            <div className="form-group">
              <label htmlFor="email">
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={handleChange}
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
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row-bottom">
            <div className="form-group">
              <label htmlFor="mensaje">
                Mensaje <span className="required">*</span>
              </label>
              <textarea
                id="mensaje"
                rows={3}
                placeholder="Escribe tu consulta aquí..."
                value={formData.mensaje}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-button-row">
            <Button type="submit" className="submit-btn">
              Enviar
            </Button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .contact-form-wrapper {
          width: 100%;
        }

        .form-container {
          background: white;
          padding: var(--space-6);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }

        .form-row-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
          margin-bottom: var(--space-4);
        }

        .form-row-middle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
          margin-bottom: var(--space-4);
        }

        .form-row-bottom {
          margin-bottom: var(--space-4);
        }

        .form-group {
          margin-bottom: 0;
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
        .form-group textarea {
          width: 100%;
          padding: var(--space-3);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 0.95rem;
          font-family: inherit;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(26, 60, 52, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 80px;
          height: 80px;
        }

        .form-button-row {
          display: flex;
          justify-content: center;
          margin-top: var(--space-2);
        }

        .form-container :global(.submit-btn) {
          white-space: nowrap;
          height: 48px;
          padding: 0 var(--space-8);
          min-width: 200px;
        }

        @media (max-width: 768px) {
          .form-container {
            padding: var(--space-4);
          }

          .form-row-top,
          .form-row-middle {
            grid-template-columns: 1fr;
            gap: var(--space-3);
          }

          .form-group textarea {
            min-height: 100px;
            height: 100px;
          }

          .form-container :global(.submit-btn) {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

