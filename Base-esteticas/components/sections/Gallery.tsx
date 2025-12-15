'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ScrollReveal from '../ScrollReveal';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

interface GalleryProps {
  eyebrow?: string;
  headline: string;
  images: GalleryImage[];
}

// Configuración de layout para cada imagen en el collage
const collageLayout = [
  { size: 'large', rotation: -2, zIndex: 1, delay: 0 },
  { size: 'medium', rotation: 1.5, zIndex: 2, delay: 50 },
  { size: 'small', rotation: -1, zIndex: 3, delay: 100 },
  { size: 'medium', rotation: 2, zIndex: 1, delay: 150 },
  { size: 'large', rotation: -1.5, zIndex: 2, delay: 200 },
  { size: 'small', rotation: 1, zIndex: 3, delay: 250 },
  { size: 'medium', rotation: -2.5, zIndex: 1, delay: 300 },
  { size: 'small', rotation: 1.5, zIndex: 2, delay: 350 },
];

const Gallery: React.FC<GalleryProps> = ({
  eyebrow = 'GALERÍA',
  headline,
  images,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  return (
    <section id="galeria" className="section-padding bg-off-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <ScrollReveal animation="fade-up" duration={1000}>
            <p className="eyebrow mb-4">{eyebrow}</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100} duration={1000}>
            <h2 className="font-heading text-charcoal max-w-3xl mx-auto text-4xl md:text-5xl lg:text-6xl">
              {headline}
            </h2>
          </ScrollReveal>
        </div>
        
        {/* Collage Container - Diseño tipo masonry con superposiciones */}
        <div className="relative mx-auto max-w-7xl mb-12">
          {/* Grid base con columnas */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6">
            {images.map((image, index) => {
              const layout = collageLayout[index % collageLayout.length];
              
              // Tamaños variados para crear interés visual
              const heightClasses = {
                large: 'h-[400px] md:h-[500px]',
                medium: 'h-[300px] md:h-[350px]',
                small: 'h-[250px] md:h-[300px]',
              };
              
              return (
                <ScrollReveal
                  key={image.id}
                  animation="scale"
                  delay={layout.delay}
                  duration={800}
                >
                  <div
                    className={`relative break-inside-avoid group cursor-pointer ${heightClasses[layout.size as keyof typeof heightClasses]}`}
                    style={{
                      transform: hoveredIndex === index 
                        ? `rotate(0deg) scale(1.02)` 
                        : `rotate(${layout.rotation}deg)`,
                      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      zIndex: hoveredIndex === index ? 20 : layout.zIndex,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {/* Contenedor de imagen con marco elegante */}
                    <div className="relative w-full h-full overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500 bg-gradient-to-br from-off-white via-off-white to-soft-beige/30">
                      {/* Marco exterior - efecto doble borde */}
                      <div className="absolute inset-0 border-[6px] md:border-[8px] border-off-white pointer-events-none z-10" />
                      
                      {/* Línea interior dorada sutil */}
                      <div className="absolute inset-[6px] md:inset-[8px] border border-accent-primary/20 group-hover:border-accent-primary/40 transition-colors duration-500 pointer-events-none z-10" />
                      
                      {/* Imagen */}
                      <div className="absolute inset-[6px] md:inset-[8px] overflow-hidden">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover transition-transform duration-800 ease-out group-hover:scale-105"
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                        
                        {/* Overlay sutil al hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
        
        {/* Instagram CTA */}
        <ScrollReveal animation="fade-up" delay={400} duration={1000}>
          <div className="text-center mt-12">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-primary/80 transition-colors group"
            >
              <svg className="w-5 h-5 transform group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="text-sm uppercase tracking-wide">Síguenos en Instagram</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Gallery;

