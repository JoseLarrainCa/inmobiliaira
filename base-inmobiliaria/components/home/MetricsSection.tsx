'use client';

import { useState, useEffect, useRef } from 'react';
import { METRICS } from '@/lib/constants';

export default function MetricsSection() {
  const metricsSectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [animatedValues, setAnimatedValues] = useState({
    sales: 0,
    properties: 0,
    years: 0,
    clients: 0,
  });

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
          sales: Math.floor(METRICS.sales * easeOut),
          properties: Math.floor(METRICS.properties * easeOut),
          years: Math.floor(METRICS.years * easeOut),
          clients: Math.floor(METRICS.clients * easeOut),
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          // Asegurar que lleguen a los valores finales
          setAnimatedValues({
            sales: METRICS.sales,
            properties: METRICS.properties,
            years: METRICS.years,
            clients: METRICS.clients,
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

  return (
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

      <style jsx>{`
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

        @media (max-width: 768px) {
          .metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .metric-value {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}

