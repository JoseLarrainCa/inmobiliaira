'use client';

import { useState, useEffect, useRef } from 'react';
import Button from '@/components/Button';
import PropertyCard from '@/components/PropertyCard';
import { getAllProperties } from '@/lib/properties';
import CalendlyEmbed from '@/components/scheduling/CalendlyEmbed';
import ContactForm from '@/components/ContactForm';
import AboutUsSection from '@/components/AboutUsSection';

export default function Home() {
  // Obtener propiedades destacadas (primeras 6)
  const allProperties = getAllProperties();
  const featuredProperties = allProperties
    .filter((p) => p.badge === 'destacado' || p.badge === 'nuevo' || p.badge === 'exclusivo')
    .slice(0, 6);

  // Referencias y estado para la animación de métricas
  const metricsSectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [animatedValues, setAnimatedValues] = useState({
    sales: 0,
    properties: 0,
    years: 0,
    clients: 0,
  });

  // Estado para el carrusel de testimonios
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials = [
    {
      text: "Encontramos nuestra casa soñada en solo 3 semanas. El equipo nos acompañó en cada paso con profesionalismo y calidez.",
      author: "María González",
      role: "Compradora",
      location: "Las Condes",
      rating: 5
    },
    {
      text: "Vendimos nuestra propiedad en tiempo récord y al mejor precio. El servicio fue excepcional desde el primer día.",
      author: "Carlos Rodríguez",
      role: "Vendedor",
      location: "Vitacura",
      rating: 5
    },
    {
      text: "La asesoría fue fundamental para tomar la mejor decisión. Nos ayudaron a encontrar exactamente lo que buscábamos.",
      author: "Ana Martínez",
      role: "Compradora",
      location: "Providencia",
      rating: 5
    },
    {
      text: "Profesionales de primer nivel. Todo el proceso fue transparente y eficiente. Recomendamos 100% sus servicios.",
      author: "Roberto Silva",
      role: "Vendedor",
      location: "La Reina",
      rating: 5
    }
  ];

  // Valores finales de las métricas
  const finalValues = {
    sales: 24, // 24B
    properties: 389,
    years: 15,
    clients: 200, // 200k
  };

  // Hook para detectar cuando la sección está en el viewport y animar números
  useEffect(() => {
    // Función para animar los números
    const animateNumbers = () => {
      const duration = 2000; // 2 segundos
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        // Función de easing (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);

        setAnimatedValues({
          sales: Math.floor(finalValues.sales * easeOut),
          properties: Math.floor(finalValues.properties * easeOut),
          years: Math.floor(finalValues.years * easeOut),
          clients: Math.floor(finalValues.clients * easeOut),
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          // Asegurar que lleguen a los valores finales
          setAnimatedValues({
            sales: finalValues.sales,
            properties: finalValues.properties,
            years: finalValues.years,
            clients: finalValues.clients,
          });
        }
      }, stepDuration);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateNumbers();
          }
        });
      },
      {
        threshold: 0.3, // Se activa cuando el 30% de la sección es visible
      }
    );

    const currentRef = metricsSectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasAnimated]);

  // Efecto para rotación automática del carrusel de testimonios
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(interval);
  }, [testimonials.length]);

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
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        {/* Video de fondo */}
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
        >
          {/* Video local en 4K (3840x2160) */}
          <source
            src="/videos/hero-background.mp4"
            type="video/mp4"
          />
          {/* Fallback: Si el navegador no soporta video, muestra la imagen del poster */}
          Tu navegador no soporta videos HTML5.
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">
              FTM - Tradición y Confianza
            </h1>
            <p className="hero-subtitle">
              Empresa dedicada al mundo de los servicios inmobiliarios, con ejecutivos de más de 15 años de trayectoria en el rubro.
            </p>
            <div className="hero-actions">
              <Button href="/propiedades" size="large">
                Ver Propiedades
              </Button>
              <Button href="/#contacto" size="large">
                Hablar con un Asesor
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Propiedades Destacadas */}
      <section id="propiedades" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Propiedades Destacadas</h2>
            <p className="text-secondary">
              Descubre nuestra selección de propiedades premium
            </p>
          </div>
          <div className="properties-grid">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="section-cta">
            <Button href="/propiedades" variant="secondary">
              Ver Todas las Propiedades
            </Button>
          </div>
        </div>
      </section>

      {/* Quiénes Somos */}
      <AboutUsSection />

      {/* Carrusel de Testimonios */}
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
              {testimonials.map((testimonial, index) => (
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
              {testimonials.map((_, index) => (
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
      </section>

      {/* Sección de Servicios con Parallax */}
      <section id="servicios" className="services-parallax-section">
        <div className="services-parallax-content">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-overlay"></div>
              <div className="service-content">
                <h3>Gestión Completa de Proyectos Inmobiliarios</h3>
                <p>Gestionamos integralmente proyectos inmobiliarios con más de 15 años de experiencia en el rubro.</p>
              </div>
            </div>
            <div className="service-card">
              <div className="service-overlay"></div>
              <div className="service-content">
                <h3>Corretaje de Propiedades</h3>
                <p>Servicios profesionales de intermediación en compra, venta y arriendo de propiedades.</p>
              </div>
            </div>
            <div className="service-card">
              <div className="service-overlay"></div>
              <div className="service-content">
                <h3>Asesoría y Consultoría Inmobiliaria</h3>
                <p>Asesoramiento experto para tomar las mejores decisiones en el mercado inmobiliario.</p>
              </div>
            </div>
            <div className="service-card">
              <div className="service-overlay"></div>
              <div className="service-content">
                <h3>Productos Innovadores</h3>
                <p>Venta de productos innovadores para propiedades con tecnología de punta.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Métricas */}
      <section ref={metricsSectionRef} className="metrics-section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: 'var(--space-12)', color: 'white' }}>
            Resultados que Hablan por Sí Solos
          </h2>
          <div className="metrics-grid">
            <div className="metric-item">
              <div className="metric-value">
                ${animatedValues.sales}B
              </div>
              <div className="metric-label">En ventas totales</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">
                {animatedValues.properties}+
              </div>
              <div className="metric-label">Propiedades vendidas</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">
                {animatedValues.years}+
              </div>
              <div className="metric-label">Años en el mercado</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">
                {animatedValues.clients}k+
              </div>
              <div className="metric-label">Clientes satisfechos</div>
            </div>
          </div>
        </div>
      </section>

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
        .hero {
          position: relative;
          height: 100vh;
          min-height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-video {
          position: absolute;
          top: 50%;
          left: 50%;
          min-width: 100%;
          min-height: 100%;
          width: auto;
          height: auto;
          transform: translate(-50%, -50%);
          object-fit: cover;
          z-index: 0;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6));
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
        }

        .hero-title {
          font-size: 4.5rem;
          font-weight: 700;
          margin-bottom: var(--space-4);
          color: white;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .hero-subtitle {
          font-size: 1.5rem;
          margin-bottom: var(--space-8);
          color: rgba(255, 255, 255, 0.95);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .hero-actions {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero-actions :global(.btn) {
          color: white !important;
        }

        .hero-actions :global(.btn:hover) {
          color: white !important;
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .section-header h2 {
          margin-bottom: var(--space-3);
        }

        .properties-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--space-6);
          margin-bottom: var(--space-8);
        }

        .section-cta {
          display: flex;
          justify-content: center;
          margin-top: var(--space-8);
        }

        /* Carrusel de Testimonios */
        .testimonials-section {
          background: var(--color-bg-secondary);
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

        /* Sección de Servicios con Parallax */
        .services-parallax-section {
          position: relative;
          min-height: 100vh;
          height: 100vh;
          display: flex;
          align-items: stretch;
          justify-content: center;
          overflow: hidden;
          background-image: url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          background-repeat: no-repeat;
        }

        .services-parallax-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 1;
        }

        .services-parallax-content {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          padding: 0;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          width: 100%;
          height: 100vh;
          margin: 0;
        }

        .service-card {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-8);
          cursor: pointer;
          transition: all var(--transition-slow);
          overflow: hidden;
          height: 100%;
        }

        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          transition: background var(--transition-slow);
          z-index: 1;
        }

        .service-card:hover::before {
          background: rgba(0, 0, 0, 0.2);
        }

        .service-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          backdrop-filter: blur(0px);
          transition: backdrop-filter var(--transition-slow);
          z-index: 2;
        }

        .service-card:hover .service-overlay {
          backdrop-filter: blur(8px);
        }

        .service-content {
          position: relative;
          z-index: 3;
          text-align: center;
          color: white;
          transition: transform var(--transition-slow);
        }

        .service-card:hover .service-content {
          transform: translateY(-10px);
        }

        .service-content h3 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: var(--space-4);
          text-transform: uppercase;
          letter-spacing: 2px;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
          transition: font-size var(--transition-slow);
          color: white;
        }

        .service-card:hover .service-content h3 {
          font-size: 2.75rem;
        }

        .service-content p {
          font-size: 1.125rem;
          line-height: 1.6;
          opacity: 0.95;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
          max-width: 400px;
          margin: 0 auto;
        }

        /* Separadores verticales entre secciones */
        .service-card:not(:last-child)::after {
          content: '';
          position: absolute;
          right: 0;
          top: 20%;
          bottom: 20%;
          width: 1px;
          background: rgba(255, 255, 255, 0.3);
          z-index: 2;
        }

        .metrics-section {
          background: var(--color-primary);
          padding: var(--space-16) 0;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--space-8);
        }

        .metric-item {
          text-align: center;
          color: white;
        }

        .metric-value {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: var(--space-2);
          color: var(--color-secondary);
        }

        .metric-label {
          font-size: 1rem;
          opacity: 0.9;
        }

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

        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
            min-height: auto;
          }

          .service-card {
            min-height: 50vh;
          }

          .service-card:nth-child(2n)::after {
            display: none;
          }

          .service-card:nth-child(2)::after {
            display: block;
          }

          .service-content h3 {
            font-size: 2rem;
          }

          .service-card:hover .service-content h3 {
            font-size: 2.25rem;
          }
        }

        @media (max-width: 768px) {
          .hero {
            height: 80vh;
          }

          .hero-video {
            min-width: 100%;
            min-height: 100%;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.125rem;
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
          }

          .properties-grid {
            grid-template-columns: 1fr;
          }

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

          .metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .metric-value {
            font-size: 2.5rem;
          }

          .services-parallax-section {
            background-attachment: scroll;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .service-card {
            min-height: 50vh;
          }

          .service-card:not(:last-child)::after {
            display: none;
          }

          .service-content h3 {
            font-size: 2rem;
          }

          .service-card:hover .service-content h3 {
            font-size: 2.25rem;
          }

          .service-content p {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
