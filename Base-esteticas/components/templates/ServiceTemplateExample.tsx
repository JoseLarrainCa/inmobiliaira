/**
 * EJEMPLO DE PLANTILLA PERSONALIZADA
 * 
 * Este es un ejemplo de cómo copiar y personalizar ServiceTemplateBase.tsx
 * 
 * INSTRUCCIONES:
 * 1. Copia este archivo y renómbralo según tu servicio (ej: FacialTreatmentTemplate.tsx)
 * 2. Cambia el nombre del componente y las props según necesites
 * 3. Personaliza las secciones, estilos, o estructura según tu necesidad
 * 4. Puedes agregar nuevas secciones, cambiar colores, modificar layouts, etc.
 */

import React from 'react';
import Image from 'next/image';
import Button from '../Button';

// Tipos base (puedes extenderlos o modificarlos según necesites)
interface Benefit {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

// Props personalizadas - puedes agregar más campos aquí
interface CustomServiceTemplateProps {
  heroImage: string;
  title: string;
  subtitle: string;
  overview: string;
  forWhom: string;
  benefits: Benefit[];
  processSteps: ProcessStep[];
  faqs: FAQ[];
  pricing?: {
    startingAt?: string;
    note?: string;
  };
  ctaText?: string;
  
  // Ejemplo de prop personalizada adicional
  // customSection?: {
  //   title: string;
  //   content: string;
  // };
}

const ServiceTemplateExample: React.FC<CustomServiceTemplateProps> = ({
  heroImage,
  title,
  subtitle,
  overview,
  forWhom,
  benefits,
  processSteps,
  faqs,
  pricing,
  ctaText = `¿Lista para ${title}?`,
}) => {
  return (
    <div>
      {/* Hero - Puedes personalizar estilos aquí */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-charcoal/30" />
        <div className="relative z-10 text-center px-6">
          <h1 className="font-heading text-white mb-4">{title}</h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">{subtitle}</p>
        </div>
      </section>
      
      {/* Overview */}
      <section className="section-padding bg-off-white">
        <div className="container-custom max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="eyebrow mb-4">¿QUÉ ES?</h3>
              <p className="text-charcoal/70 leading-relaxed">{overview}</p>
            </div>
            <div>
              <h3 className="eyebrow mb-4">¿PARA QUIÉN ES?</h3>
              <p className="text-charcoal/70 leading-relaxed">{forWhom}</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Benefits - Ejemplo: puedes cambiar el layout aquí */}
      <section className="section-padding bg-soft-beige">
        <div className="container-custom">
          <h2 className="font-heading text-charcoal text-center mb-16">Beneficios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="text-center">
                {benefit.icon && (
                  <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-accent-primary flex items-center justify-center">
                      <span className="text-accent-primary text-2xl">{benefit.icon}</span>
                    </div>
                  </div>
                )}
                <h3 className="font-heading text-xl mb-3">{benefit.title}</h3>
                <p className="text-charcoal/70 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Process */}
      <section className="section-padding bg-off-white">
        <div className="container-custom max-w-4xl">
          <h2 className="font-heading text-charcoal text-center mb-16">El Proceso</h2>
          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <div key={step.id} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent-primary text-white flex items-center justify-center font-heading text-xl">
                    {step.step}
                  </div>
                </div>
                <div className="flex-grow pt-1">
                  <h3 className="font-heading text-xl mb-2">{step.title}</h3>
                  <p className="text-charcoal/70">{step.description}</p>
                  {index < processSteps.length - 1 && (
                    <div className="w-px h-8 bg-charcoal/10 ml-6 mt-4" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQs */}
      <section className="section-padding bg-soft-beige">
        <div className="container-custom max-w-4xl">
          <h2 className="font-heading text-charcoal text-center mb-16">Preguntas Frecuentes</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <details key={faq.id} className="group bg-off-white p-6 rounded-sm">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <h3 className="font-body font-medium text-charcoal">{faq.question}</h3>
                  <span className="text-accent-primary text-2xl group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="text-charcoal/70 mt-4 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      
      {/* Pricing (Optional) */}
      {pricing && (
        <section className="section-padding bg-off-white">
          <div className="container-custom max-w-2xl text-center">
            <h2 className="font-heading text-charcoal mb-6">Inversión</h2>
            {pricing.startingAt && (
              <p className="text-4xl font-heading text-accent-primary mb-4">
                Desde ${pricing.startingAt}
              </p>
            )}
            {pricing.note && (
              <p className="text-charcoal/70 text-sm">{pricing.note}</p>
            )}
          </div>
        </section>
      )}
      
      {/* CTA */}
      <section className="section-padding bg-accent-primary">
        <div className="container-custom text-center">
          <h2 className="font-heading text-white mb-8">{ctaText}</h2>
          <Button
            variant="secondary"
            size="lg"
            href="/contacto"
            className="!border-white !text-white hover:!bg-white hover:!text-accent-primary"
          >
            Reservar Consulta
          </Button>
        </div>
      </section>
      
      {/* 
        EJEMPLO: Sección personalizada adicional
        Puedes agregar nuevas secciones aquí según necesites
        
      <section className="section-padding bg-off-white">
        <div className="container-custom">
          <h2 className="font-heading text-charcoal text-center mb-8">Sección Personalizada</h2>
          <p className="text-charcoal/70 text-center">Contenido personalizado aquí</p>
        </div>
      </section>
      */}
    </div>
  );
};

export default ServiceTemplateExample;
