'use client';

import Button from '@/components/Button';
import { SITE_CONFIG } from '@/lib/site-config';

export default function HeroSection() {
  return (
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
            {SITE_CONFIG.empresa.nombre} - {SITE_CONFIG.empresa.eslogan}
          </h1>
          <p className="hero-subtitle">
            {SITE_CONFIG.empresa.descripcion}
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
        }
      `}</style>
    </section>
  );
}

