import { notFound } from 'next/navigation';
import PropertyPageContent from './PropertyPageContent';
import { getAllProperties, getPropertyBySlug } from '@/lib/properties';

export async function generateStaticParams() {
  const properties = getAllProperties();
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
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

