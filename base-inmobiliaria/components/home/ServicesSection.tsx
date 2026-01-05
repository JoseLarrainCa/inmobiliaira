'use client';

import { SERVICES } from '@/lib/constants';

export default function ServicesSection() {
  return (
    <section id="servicios" className="services-parallax-section">
      <div className="services-parallax-content">
        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-overlay"></div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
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
    </section>
  );
}

