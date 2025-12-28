'use client';

import Image from 'next/image';
import Button from '@/components/Button';
import PropertyCard from '@/components/PropertyCard';
import { getAllProperties } from '@/lib/properties';

export default function Home() {
  // Obtener propiedades destacadas (primeras 6)
  const allProperties = getAllProperties();
  const featuredProperties = allProperties
    .filter((p) => p.badge === 'destacado' || p.badge === 'nuevo')
    .slice(0, 6);

  const comunidades = [
    {
      name: 'Las Condes',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      count: 45,
      slug: 'las-condes',
    },
    {
      name: 'Providencia',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
      count: 32,
      slug: 'providencia',
    },
    {
      name: 'Vitacura',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      count: 28,
      slug: 'vitacura',
    },
    {
      name: 'La Reina',
      image: 'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800&q=80',
      count: 18,
      slug: 'la-reina',
    },
    {
      name: 'Ñuñoa',
      image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
      count: 24,
      slug: 'nunoa',
    },
    {
      name: 'Lo Barnechea',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      count: 15,
      slug: 'lo-barnechea',
    },
  ];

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
          <source
            src="https://cdn.coverr.co/videos/coverr-luxury-house-exterior-8238/1080p.mp4"
            type="video/mp4"
          />
          {/* Fallback para navegadores que no soporten video */}
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">
              Encuentra tu Próxima Propiedad en Santiago
            </h1>
            <p className="hero-subtitle">
              Más de 15 años conectando familias con propiedades excepcionales
            </p>
            <div className="hero-actions">
              <Button href="/propiedades" size="large">
                Ver Propiedades
              </Button>
              <Button href="/contacto" variant="secondary" size="large" className="hero-btn-secondary">
                Hablar con un Asesor
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Propiedades Destacadas */}
      <section className="section">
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

      {/* Comunidades */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Explora por Comunidad</h2>
            <p className="text-secondary">
              Encuentra propiedades en las mejores zonas de Santiago
            </p>
          </div>
          <div className="communities-grid">
            {comunidades.map((comunidad) => (
              <a
                key={comunidad.slug}
                href={`/comunidades/${comunidad.slug}`}
                className="community-card"
              >
                <div className="community-image">
                  <Image
                    src={comunidad.image}
                    alt={comunidad.name}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="community-overlay">
                    <h3 className="community-name">{comunidad.name}</h3>
                    <p className="community-count">{comunidad.count} propiedades</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Compradores y Vendedores */}
      <section className="section">
        <div className="container">
          <div className="dual-section">
            {/* Compradores */}
            <div className="dual-card">
              <div className="dual-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3>¿Buscas Comprar?</h3>
              <ul className="dual-benefits">
                <li>Asesoría personalizada sin costo</li>
                <li>Acceso a propiedades exclusivas</li>
                <li>Financiamiento facilitado</li>
                <li>Acompañamiento en todo el proceso</li>
              </ul>
              <Button href="/comprar" variant="secondary">
                Comenzar Búsqueda
              </Button>
            </div>

            {/* Vendedores */}
            <div className="dual-card">
              <div className="dual-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3>¿Quieres Vender?</h3>
              <ul className="dual-benefits">
                <li>Tasación gratuita de tu propiedad</li>
                <li>Marketing profesional</li>
                <li>Red de compradores calificados</li>
                <li>Venta rápida y segura</li>
              </ul>
              <Button href="/vender" variant="secondary">
                Tasar mi Propiedad
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Métricas */}
      <section className="metrics-section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: 'var(--space-12)', color: 'white' }}>
            Resultados que Hablan por Sí Solos
          </h2>
          <div className="metrics-grid">
            <div className="metric-item">
              <div className="metric-value">$24B</div>
              <div className="metric-label">En ventas totales</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">389+</div>
              <div className="metric-label">Propiedades vendidas</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">15+</div>
              <div className="metric-label">Años en el mercado</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">200k+</div>
              <div className="metric-label">Clientes satisfechos</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>¿Listo para Encontrar tu Próximo Hogar?</h2>
            <p>Nuestro equipo está aquí para ayudarte en cada paso del camino.</p>
            <Button href="/contacto" size="large">
              Contactar Ahora
            </Button>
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

        .hero-btn-secondary {
          background: transparent !important;
          color: white !important;
          border: 2px solid white !important;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .hero-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1) !important;
          color: white !important;
          border-color: white !important;
          backdrop-filter: blur(10px);
        }

        .section-alt {
          background: var(--color-bg-secondary);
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

        .communities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--space-6);
        }

        .community-card {
          display: block;
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          aspect-ratio: 4/3;
          transition: transform var(--transition-slow);
        }

        .community-card:hover {
          transform: translateY(-4px);
        }

        .community-image {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .community-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.7));
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: var(--space-6);
          color: white;
        }

        .community-name {
          font-size: 1.75rem;
          font-weight: 600;
          margin-bottom: var(--space-2);
        }

        .community-count {
          font-size: 0.875rem;
          opacity: 0.9;
        }

        .dual-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-8);
        }

        .dual-card {
          background: white;
          padding: var(--space-8);
          border-radius: var(--radius-lg);
          border: 2px solid var(--color-border);
          text-align: center;
          transition: all var(--transition-slow);
        }

        .dual-card:hover {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-xl);
        }

        .dual-icon {
          display: flex;
          justify-content: center;
          margin-bottom: var(--space-4);
          color: var(--color-primary);
        }

        .dual-card h3 {
          font-size: 1.875rem;
          margin-bottom: var(--space-6);
        }

        .dual-benefits {
          list-style: none;
          text-align: left;
          margin-bottom: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .dual-benefits li {
          padding-left: var(--space-6);
          position: relative;
        }

        .dual-benefits li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--color-primary);
          font-weight: bold;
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

        .cta-content {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }

        .cta-content h2 {
          margin-bottom: var(--space-4);
        }

        .cta-content p {
          font-size: 1.25rem;
          color: var(--color-text-secondary);
          margin-bottom: var(--space-6);
        }

        @media (max-width: 768px) {
          .hero {
            height: 80vh;
          }

          .hero-video {
            /* En móviles, aseguramos que el video cubra toda la pantalla */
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

          .communities-grid {
            grid-template-columns: 1fr;
          }

          .dual-section {
            grid-template-columns: 1fr;
          }

          .metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .metric-value {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
}
