'use client';

import { useState, useEffect } from 'react';
import { TESTIMONIALS } from '@/lib/constants';

export default function TestimonialsCarousel() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Efecto para rotación automática del carrusel de testimonios
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  // Componente StarRating para mostrar estrellas
  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div 
        className="star-rating"
        style={{
          display: 'inline-flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`star-icon ${i < rating ? 'filled' : ''}`}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: '18px',
              height: '18px',
              flexShrink: 0,
            }}
          >
            <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/>
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section id="testimonios" className="section testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2>Lo que Dicen Nuestros Clientes</h2>
          <p className="text-secondary">
            Más de 200 familias confían en nosotros
          </p>
        </div>
        <div className="testimonials-carousel">
          <div 
            className="testimonials-track"
            style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
          >
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  <svg className="testimonial-quote" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                  <StarRating rating={testimonial.rating} />
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <strong>{testimonial.author}</strong>
                    <span>{testimonial.role} • {testimonial.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonials-dots">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                className={`testimonial-dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .testimonials-section {
          background: var(--color-bg-secondary);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .section-header h2 {
          margin-bottom: var(--space-3);
        }

        .testimonials-carousel {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
          overflow: visible;
          padding: var(--space-8) var(--space-4);
        }

        .testimonials-track {
          display: flex;
          transition: transform 0.6s ease-in-out;
          will-change: transform;
          align-items: flex-start;
        }

        .testimonial-card {
          min-width: 100%;
          width: 100%;
          flex-shrink: 0;
          padding: 0 var(--space-4);
          height: auto;
          min-height: 400px;
          display: flex;
          align-items: flex-start;
          box-sizing: border-box;
        }

        .testimonial-content {
          background: white;
          padding: var(--space-8) var(--space-6);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          text-align: center;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          width: 100%;
          height: 100%;
          min-height: 350px;
          flex-grow: 1;
        }

        .testimonial-quote {
          width: 48px;
          height: 48px;
          color: var(--color-primary);
          opacity: 0.15;
          margin-bottom: var(--space-4);
          flex-shrink: 0;
        }

        .star-rating {
          display: inline-flex !important;
          flex-direction: row !important;
          flex-wrap: nowrap !important;
          justify-content: center;
          align-items: center;
          gap: 4px;
          margin: 0 auto var(--space-4) auto;
          width: auto;
        }

        .star-icon {
          display: inline-block !important;
          width: 18px !important;
          height: 18px !important;
          min-width: 18px;
          min-height: 18px;
          max-width: 18px;
          max-height: 18px;
          color: rgba(212, 184, 150, 0.3);
          transition: color var(--transition-base);
          flex-shrink: 0;
        }

        .star-icon.filled {
          color: var(--color-secondary);
        }

        .testimonial-text {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--color-text-primary);
          margin-bottom: var(--space-6);
          font-style: italic;
          width: 100%;
          max-width: 100%;
          height: auto;
          min-height: 80px;
          max-height: none;
          overflow: visible;
          word-wrap: break-word;
          overflow-wrap: break-word;
          white-space: normal;
          hyphens: auto;
          flex-grow: 1;
        }

        .testimonial-author {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }

        .testimonial-author strong {
          font-size: 1.125rem;
          color: var(--color-primary);
          font-weight: 600;
        }

        .testimonial-author span {
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }

        .testimonials-dots {
          display: flex;
          justify-content: center;
          gap: var(--space-2);
          margin-top: var(--space-6);
        }

        .testimonial-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: var(--color-border);
          cursor: pointer;
          transition: all var(--transition-base);
          padding: 0;
        }

        .testimonial-dot:hover {
          background: var(--color-primary-light);
        }

        .testimonial-dot.active {
          background: var(--color-primary);
          width: 32px;
          border-radius: 6px;
        }

        @media (max-width: 768px) {
          .testimonial-text {
            font-size: 1rem;
            line-height: 1.7;
            width: 100%;
            height: auto;
            min-height: 60px;
            word-wrap: break-word;
            overflow-wrap: break-word;
            white-space: normal;
            flex-grow: 1;
          }

          .testimonial-content {
            padding: var(--space-6) var(--space-4);
            width: 100%;
            height: 100%;
            min-height: 300px;
          }
          
          .testimonial-card {
            height: auto;
            min-height: 320px;
            padding: 0 var(--space-2);
          }
          
          .testimonials-carousel {
            padding: var(--space-6) var(--space-2);
            overflow: visible;
            max-width: 100%;
          }

          .star-icon {
            width: 16px !important;
            height: 16px !important;
            min-width: 16px;
            min-height: 16px;
            max-width: 16px;
            max-height: 16px;
          }
          
          .star-rating {
            gap: 4px;
          }

          .testimonial-quote {
            width: 36px;
            height: 32px;
          }
        }
      `}</style>
    </section>
  );
}

