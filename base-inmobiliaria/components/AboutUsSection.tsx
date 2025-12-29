'use client';

import { useEffect, useRef, useState } from 'react';
import AgentProfile from './AgentProfile';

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
      id="nuestro-equipo"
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
            Conoce a Nuestro Equipo
          </h2>
          <p 
            style={{ 
              fontSize: '1.25rem', 
              color: '#6b7280',
              maxWidth: '48rem',
              margin: '0 auto',
            }}
          >
            En nuestra empresa, combinamos años de experiencia y una pasión
            inquebrantable por el mercado inmobiliario para ofrecerte un
            servicio excepcional.
          </p>
        </div>

        <div style={{ marginTop: '3rem' }}>
          <AgentProfile
            name="Kumara Wilcoxon"
            title="Agente Inmobiliario Principal"
            bio="Con más de 20 años de experiencia, Kumara Wilcoxon es el rostro del mercado inmobiliario de lujo en Austin, Texas. Ha vendido más de $2.5 mil millones a lo largo de su carrera y es reconocida como la agente número 1 por Austin Business Journal por cinco años consecutivos."
            imageUrl="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=800&fit=crop&q=80"
            hoverImageUrl="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=800&fit=crop&q=80"
            imagePosition="left"
            scrollDirection="left"
          />

          <div style={{ marginTop: '4rem' }}>
            <AgentProfile
              name="Chris Cortazzo"
              title="Icono Inmobiliario de Malibu"
              bio="Chris Cortazzo es una institución en Malibú, sinónimo de lujo y experiencia inigualable. Su profunda conexión con la ciudad es la razón por la que celebridades y líderes empresariales confían en él para guiarlos a través de uno de los mercados inmobiliarios más exclusivos del mundo."
              imageUrl="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=800&fit=crop&q=80"
              hoverImageUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=800&fit=crop&q=80"
              imagePosition="right"
              scrollDirection="right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
