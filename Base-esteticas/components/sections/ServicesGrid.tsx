import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '../ScrollReveal';
import Button from '../Button';

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

interface ServicesGridProps {
  eyebrow?: string;
  headline: string;
  services: Service[];
}

const ServicesGrid: React.FC<ServicesGridProps> = ({
  eyebrow = 'NUESTROS SERVICIOS',
  headline,
  services,
}) => {
  return (
    <section id="servicios" className="section-padding bg-soft-beige">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-20 lg:mb-24">
          <ScrollReveal animation="fade-up" duration={1000}>
            <p className="eyebrow mb-6">{eyebrow}</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100} duration={1000}>
            <h2 className="font-heading text-charcoal max-w-4xl mx-auto text-4xl md:text-5xl lg:text-6xl leading-tight">
              {headline}
            </h2>
          </ScrollReveal>
        </div>
        
        {/* Grid Mejorado - Estilo HRA Skin */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
          {services.map((service, index) => (
            <ScrollReveal 
              key={service.id}
              animation="fade-up"
              delay={index * 100}
              duration={1000}
            >
              <Link href={service.href} className="group block">
                <div className="bg-off-white rounded-sm overflow-hidden transition-all duration-500 hover:shadow-xl h-full flex flex-col">
                  {/* Imagen con borde decorativo */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <div className="absolute inset-0 border-2 border-charcoal/10 group-hover:border-accent-primary/30 transition-colors duration-500 z-10 pointer-events-none" 
                         style={{ margin: '12px' }} />
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105"
                    />
                    {/* Overlay sutil al hover */}
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/5 transition-colors duration-500 z-0" />
                  </div>
                  
                  {/* Contenido */}
                  <div className="p-8 lg:p-10 flex-grow flex flex-col">
                    <h3 className="font-heading text-3xl md:text-4xl mb-4 text-charcoal group-hover:text-accent-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-6 flex-grow">
                      {service.description}
                    </p>
                    
                    {/* CTA Button integrado */}
                    <div className="mt-auto">
                      <span className="inline-flex items-center gap-2 text-accent-primary text-sm uppercase tracking-extra-wide font-body group-hover:gap-4 transition-all duration-300">
                        Conocer más
                        <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        
        {/* CTA adicional al final */}
        <ScrollReveal animation="fade-up" delay={600} duration={1000}>
          <div className="text-center mt-16 lg:mt-20">
            <p className="text-charcoal/60 mb-6 text-lg">
              ¿No estás segura qué tratamiento es ideal para ti?
            </p>
            <Button variant="primary" size="lg" href="/contacto">
              Agenda una Consulta Personalizada
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ServicesGrid;

