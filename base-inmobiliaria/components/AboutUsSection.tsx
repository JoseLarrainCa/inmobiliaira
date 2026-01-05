'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function AboutUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '-100px 0px'
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section 
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="empresa"
      className={`section section-alt ${isVisible ? 'fade-in-up' : ''}`}
      style={{
        padding: '4rem 0',
        backgroundColor: 'var(--color-bg-secondary, #f5f5f4)',
        minHeight: '400px',
      }}
    >
      <div 
        className="container"
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 1.5rem',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 
            style={{ 
              fontSize: '2.5rem', 
              fontWeight: 800, 
              color: '#1f2937',
              marginBottom: '1.5rem',
            }}
          >
            EMPRESA
          </h2>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem' }}>
            <p 
              style={{ 
                fontSize: '1.125rem', 
                color: '#4b5563',
                lineHeight: '1.8',
                marginBottom: '1.5rem',
              }}
            >
              {SITE_CONFIG.empresa.descripcion}
            </p>
            <p 
              style={{ 
                fontSize: '1.125rem', 
                color: '#4b5563',
                lineHeight: '1.8',
                marginBottom: '1.5rem',
              }}
            >
              Parte de los servicios que ofrecemos son: {SITE_CONFIG.empresa.servicios.join(', ')}.
            </p>
            <p 
              style={{ 
                fontSize: '1.125rem', 
                color: '#4b5563',
                lineHeight: '1.8',
                marginBottom: '1.5rem',
              }}
            >
              {SITE_CONFIG.empresa.diferencial}
            </p>
            <p 
              style={{ 
                fontSize: '1.25rem', 
                color: '#1f2937',
                lineHeight: '1.8',
                fontStyle: 'italic',
                fontWeight: 600,
                marginTop: '2rem',
                padding: '1.5rem',
                background: '#f9fafb',
                borderRadius: '8px',
                borderLeft: '4px solid var(--color-primary)',
              }}
            >
              "{SITE_CONFIG.empresa.filosofia}"
            </p>
          </div>

          {/* Video de YouTube */}
          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <div style={{ 
              position: 'relative', 
              paddingBottom: '56.25%', 
              height: 0, 
              overflow: 'hidden',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <iframe
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                }}
                src={SITE_CONFIG.video.video_destacado.url.replace('watch?v=', 'embed/')}
                title={SITE_CONFIG.video.video_destacado.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
