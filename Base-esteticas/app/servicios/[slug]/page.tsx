import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceTemplate from '@/components/ServiceTemplate';
import { notFound } from 'next/navigation';
import { placeholders } from '@/lib/placeholders';

// Datos de servicios - En producción vendría de CMS/DB
const servicesData: Record<string, any> = {
  injectables: {
    heroImage: placeholders.services.injectables,
    title: 'Injectables',
    subtitle: 'Botox, fillers y neuromoduladores para resultados naturales y armoniosos',
    overview: 'Los tratamientos inyectables son procedimientos mínimamente invasivos que utilizan productos aprobados por la FDA para suavizar arrugas, restaurar volumen y realzar los contornos faciales de manera natural.',
    forWhom: 'Ideal para personas que buscan reducir líneas de expresión, prevenir el envejecimiento prematuro, o restaurar volumen facial perdido con el tiempo. Resultados visibles sin cirugía.',
    benefits: [
      { id: '1', title: 'Resultados Naturales', description: 'Técnica conservadora que realza sin exagerar', icon: '✨' },
      { id: '2', title: 'Sin Tiempo de Recuperación', description: 'Regresa a tus actividades inmediatamente', icon: '⏱️' },
      { id: '3', title: 'Resultados Duraderos', description: 'Efectos que duran de 3 a 12 meses', icon: '📅' },
      { id: '4', title: 'Procedimiento Rápido', description: 'Sesiones de 15-30 minutos', icon: '⚡' },
    ],
    processSteps: [
      { id: '1', step: 1, title: 'Consulta Personalizada', description: 'Evaluamos tu anatomía facial y discutimos tus objetivos estéticos.' },
      { id: '2', step: 2, title: 'Planificación del Tratamiento', description: 'Diseñamos un plan personalizado con las áreas a tratar y productos recomendados.' },
      { id: '3', step: 3, title: 'Aplicación', description: 'Procedimiento cómodo con técnica precisa. Anestesia tópica disponible.' },
      { id: '4', step: 4, title: 'Seguimiento', description: 'Revisión a las 2 semanas para evaluar resultados y ajustes si necesario.' },
    ],
    faqs: [
      { id: '1', question: '¿Duele el procedimiento?', answer: 'La mayoría de los pacientes describen una molestia mínima. Usamos agujas ultrafinas y técnicas avanzadas para maximizar tu comodidad. Anestesia tópica disponible.' },
      { id: '2', question: '¿Cuánto duran los resultados?', answer: 'Botox dura aproximadamente 3-4 meses. Los fillers de ácido hialurónico pueden durar de 6 a 18 meses dependiendo del área tratada y el producto utilizado.' },
      { id: '3', question: '¿Cuándo veré resultados?', answer: 'Botox: 3-7 días para efecto completo. Fillers: Resultados inmediatos que mejoran en las siguientes 2 semanas.' },
      { id: '4', question: '¿Hay efectos secundarios?', answer: 'Efectos temporales comunes incluyen enrojecimiento leve, hinchazón mínima o pequeños moretones que desaparecen en días.' },
    ],
    pricing: {
      startingAt: '350',
      note: 'El precio varía según áreas tratadas y cantidad de producto. Consulta incluida.',
    },
  },
  faciales: {
    heroImage: placeholders.services.faciales,
    title: 'Tratamientos Faciales',
    subtitle: 'HydraFacial, peeling químico y cuidado avanzado de la piel',
    overview: 'Nuestros tratamientos faciales médicos combinan tecnología avanzada con ingredientes de grado clínico para transformar tu piel desde adentro hacia afuera.',
    forWhom: 'Perfecto para todo tipo de piel. Trata acné, manchas, textura irregular, poros dilatados, líneas finas y deshidratación.',
    benefits: [
      { id: '1', title: 'Piel Radiante', description: 'Luminosidad visible desde la primera sesión', icon: '✨' },
      { id: '2', title: 'Hidratación Profunda', description: 'Restaura la barrera cutánea', icon: '💧' },
      { id: '3', title: 'Textura Mejorada', description: 'Piel más suave y uniforme', icon: '🌟' },
      { id: '4', title: 'Cero Downtime', description: 'Sin descamación ni enrojecimiento prolongado', icon: '✓' },
    ],
    processSteps: [
      { id: '1', step: 1, title: 'Análisis de Piel', description: 'Evaluación completa con tecnología de imagen para identificar necesidades.' },
      { id: '2', step: 2, title: 'Limpieza Profunda', description: 'Exfoliación y extracción de impurezas sin dolor.' },
      { id: '3', step: 3, title: 'Tratamiento Personalizado', description: 'Aplicación de sueros específicos según tu tipo de piel.' },
      { id: '4', step: 4, title: 'Hidratación & Protección', description: 'Sellamos los beneficios con productos médicos de alta calidad.' },
    ],
    faqs: [
      { id: '1', question: '¿Con qué frecuencia debo hacerme un facial?', answer: 'Recomendamos tratamientos mensuales para mantener resultados óptimos. Para problemas específicos, puede ser quincenal inicialmente.' },
      { id: '2', question: '¿Puedo maquillarme después?', answer: 'Sí, puedes aplicar maquillaje inmediatamente después del tratamiento. Tu piel estará tan radiante que quizás no lo necesites.' },
      { id: '3', question: '¿Es seguro para piel sensible?', answer: 'Absolutamente. Personalizamos cada tratamiento según tu tipo de piel y sensibilidad. Usamos productos hipoalergénicos.' },
    ],
    pricing: {
      startingAt: '180',
      note: 'Paquetes mensuales disponibles con descuento.',
    },
  },
};

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = servicesData[params.slug];
  
  if (!service) {
    notFound();
  }
  
  return (
    <>
      <Header />
      <main>
        <ServiceTemplate {...service} />
      </main>
      <Footer />
    </>
  );
}

