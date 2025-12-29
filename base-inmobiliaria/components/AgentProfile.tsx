'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface AgentProfileProps {
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
  hoverImageUrl?: string; // Imagen alternativa para hover
  imagePosition?: 'left' | 'right';
  scrollDirection?: 'left' | 'right';
}

export default function AgentProfile({
  name,
  title,
  bio,
  imageUrl,
  hoverImageUrl,
  imagePosition = 'left',
  scrollDirection = 'left',
}: AgentProfileProps) {
  // Iniciamos visible para evitar problemas de SSR/hidratación
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Solo ejecutar en el cliente
    if (typeof window === 'undefined') return;

    const currentRef = profileRef.current;
    if (!currentRef) return;

    // Verificar si IntersectionObserver está disponible
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    // Limpiar observer anterior si existe
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Crear nuevo observer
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
        rootMargin: '50px',
      }
    );

    observer.observe(currentRef);
    observerRef.current = observer;

    // Cleanup
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []); // Sin dependencias para evitar re-creaciones

  const flexDirection = imagePosition === 'right' ? 'md:flex-row-reverse' : 'md:flex-row';
  
  // Estilos dinámicos basados en isVisible
  const containerStyle = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible 
      ? 'translateX(0)' 
      : scrollDirection === 'left' 
        ? 'translateX(-50px)' 
        : 'translateX(50px)',
    transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
  };

  return (
    <div
      ref={profileRef}
      style={containerStyle}
      className={`flex flex-col ${flexDirection} items-center md:items-start gap-8 md:gap-12 py-8 group`}
    >
      <div 
        className="flex-shrink-0 relative overflow-hidden rounded-lg shadow-2xl w-64 h-64 md:w-80 md:h-80"
        style={{
          transition: 'transform 0.3s ease-in-out',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          setIsHovered(true);
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          setIsHovered(false);
        }}
      >
        {/* Contenedor para las imágenes */}
        <div className="relative w-full h-full rounded-lg">
          {/* Imagen principal */}
          <div
            className="absolute inset-0 rounded-lg"
            style={{
              opacity: isHovered && hoverImageUrl ? 0 : 1,
              transition: 'opacity 0.4s ease-in-out',
            }}
          >
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 256px, 320px"
              unoptimized
            />
          </div>
          {/* Imagen alternativa (solo si existe hoverImageUrl) */}
          {hoverImageUrl && (
            <div
              className="absolute inset-0 rounded-lg"
              style={{
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.4s ease-in-out',
              }}
            >
              <Image
                src={hoverImageUrl}
                alt={`${name} - Vista alternativa`}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 256px, 320px"
                unoptimized
              />
            </div>
          )}
        </div>
        <div 
          className="absolute inset-0 bg-black rounded-lg pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-300"
        />
      </div>
      <div className="flex-1 text-center md:text-left transition-transform duration-300 ease-in-out group-hover:translate-x-2">
        <h3 
          className="text-3xl md:text-4xl font-bold mb-2"
          style={{ color: '#1f2937' }}
        >
          {name}
        </h3>
        <p 
          className="text-xl md:text-2xl mb-6"
          style={{ color: 'var(--color-primary, #1a3c34)' }}
        >
          {title}
        </p>
        <div className="leading-relaxed space-y-4" style={{ color: '#374151' }}>
          {bio.split('\n').map((paragraph, index) => (
            <p key={index} className="text-base md:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
