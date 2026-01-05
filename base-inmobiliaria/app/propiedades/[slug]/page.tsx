import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PropertyPageContent from './PropertyPageContent';
import { getAllProperties, getPropertyBySlug } from '@/lib/properties';
import { SITE_CONFIG } from '@/lib/site-config';

export async function generateStaticParams() {
  const properties = getAllProperties();
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return {
      title: 'Propiedad no encontrada',
    };
  }

  const operationType = property.operation === 'venta' ? 'Venta' : 'Arriendo';
  const title = `${property.title} - ${operationType} en ${property.comuna}`;
  const description = property.description || `${property.type} en ${operationType.toLowerCase()} en ${property.comuna}, ${property.region}. ${property.bedrooms} dormitorios, ${property.bathrooms} baños, ${property.surface}m².`;

  return {
    title,
    description,
    keywords: [
      property.type,
      property.operation,
      property.comuna,
      property.region,
      'propiedad',
      'inmobiliaria',
      SITE_CONFIG.empresa.nombre,
      ...SITE_CONFIG.seo.keywords,
    ],
    openGraph: {
      title,
      description,
      images: [
        {
          url: property.image,
          width: 1200,
          height: 630,
          alt: property.title,
        },
      ],
      type: 'website',
      locale: 'es_CL',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [property.image],
    },
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const allProperties = getAllProperties();
  const relatedProperties = allProperties
    .filter((p) => (p.comuna === property.comuna || p.type === property.type) && p.id !== property.id)
    .slice(0, 3);

  return <PropertyPageContent property={property} relatedProperties={relatedProperties} />;
}

