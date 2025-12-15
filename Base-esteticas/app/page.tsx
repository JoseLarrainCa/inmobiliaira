import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/sections/Hero';
import Intro from '@/components/sections/Intro';
import ServicesGrid from '@/components/sections/ServicesGrid';
import AlternatingFeatures from '@/components/sections/AlternatingFeatures';
import Testimonials from '@/components/sections/Testimonials';
import Gallery from '@/components/sections/Gallery';
import CTABlock from '@/components/sections/CTABlock';
import { placeholders } from '@/lib/placeholders';

export default function Home() {
  // Data - En producción, esto vendría de un CMS o base de datos
  const services = [
    {
      id: '1',
      title: 'Injectables',
      description: 'Botox, fillers y tratamientos anti-edad para resultados naturales.',
      image: placeholders.services.injectables,
      href: '/servicios/injectables',
    },
    {
      id: '2',
      title: 'Tratamientos Faciales',
      description: 'Hydrafacial, peeling químico y cuidado personalizado de la piel.',
      image: placeholders.services.faciales,
      href: '/servicios/faciales',
    },
    {
      id: '3',
      title: 'Escultura Corporal',
      description: 'CoolSculpting, radiofrecuencia y tratamientos de contorno corporal.',
      image: placeholders.services.corporal,
      href: '/servicios/corporal',
    },
    {
      id: '4',
      title: 'Wellness',
      description: 'Terapia IV, suplementos y programas de bienestar integral.',
      image: placeholders.services.wellness,
      href: '/servicios/wellness',
    },
    {
      id: '5',
      title: 'Tratamientos Láser',
      description: 'Depilación láser, rejuvenecimiento y eliminación de manchas.',
      image: placeholders.services.laser,
      href: '/servicios/laser',
    },
    {
      id: '6',
      title: 'Cuidado de la Piel',
      description: 'Productos médicos y rutinas personalizadas para tu tipo de piel.',
      image: placeholders.services.skincare,
      href: '/servicios/skincare',
    },
  ];

  const features = [
    {
      id: '1',
      eyebrow: 'TRATAMIENTO DESTACADO',
      title: 'Botox Natural',
      description: 'Nuestro enfoque único en neuromoduladores garantiza resultados que realzan tu belleza natural sin parecer "congelado". Con años de experiencia, entendemos la anatomía facial para crear armonía y suavidad.',
      image: placeholders.features.botox,
      href: '/servicios/injectables',
    },
    {
      id: '2',
      eyebrow: 'EXPERIENCIA PREMIUM',
      title: 'HydraFacial MD',
      description: 'El tratamiento facial más solicitado del mundo. Limpieza profunda, exfoliación y hidratación en una sola sesión. Resultados visibles inmediatos sin tiempo de recuperación.',
      image: placeholders.features.hydrafacial,
      href: '/servicios/faciales',
    },
  ];

  const testimonials = [
    {
      id: '1',
      name: 'María González',
      treatment: 'Botox & Fillers',
      quote: 'La atención es excepcional. Me siento más segura y radiante. Los resultados son exactamente lo que buscaba: natural y elegante.',
      rating: 5,
    },
    {
      id: '2',
      name: 'Ana Rodríguez',
      treatment: 'HydraFacial',
      quote: 'Mi piel nunca se había visto tan luminosa. El ambiente es relajante y el equipo es sumamente profesional. Totalmente recomendado.',
      rating: 5,
    },
    {
      id: '3',
      name: 'Laura Martínez',
      treatment: 'CoolSculpting',
      quote: 'Después de años buscando una solución no invasiva, finalmente encontré resultados reales. El proceso fue cómodo y el seguimiento impecable.',
      rating: 5,
    },
  ];

  const galleryImages = placeholders.gallery.map((src, index) => ({
    id: `${index + 1}`,
    src,
    alt: `Galería imagen ${index + 1}`,
  }));

  return (
    <>
      <Header />
      <main id="main-content">
        <Hero
          headline="Redefining Natural Beauty"
          subheadline="Tratamientos estéticos de lujo en un ambiente sereno. Realza tu belleza natural con nuestro equipo de expertos."
          backgroundImage={placeholders.hero}
        />
        
        <Intro
          headline="Tu Belleza, Nuestra Pasión"
          body="En nuestra clínica, combinamos la ciencia médica más avanzada con un enfoque artístico para crear resultados que realzan tu belleza única. Cada tratamiento es personalizado, cada experiencia es excepcional."
          signature="Dra. Nombre Apellido"
        />
        
        <ServicesGrid
          headline="Tratamientos Diseñados Para Ti"
          services={services}
        />
        
        <AlternatingFeatures features={features} />
        
        <Testimonials
          headline="Lo Que Dicen Nuestros Clientes"
          testimonials={testimonials}
        />
        
        <Gallery
          headline="Resultados Que Hablan Por Sí Mismos"
          images={galleryImages}
        />
        
        <CTABlock
          headline="¿Lista Para Brillar?"
          subheadline="Agenda tu consulta personalizada y descubre cómo podemos ayudarte a alcanzar tus objetivos estéticos."
        />
      </main>
      <Footer />
    </>
  );
}

