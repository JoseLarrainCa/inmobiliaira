import { mockProperties } from '@/data/properties';
import { Property } from '@/types/property';

export function getAllProperties(): Property[] {
  // Hoy usamos mocks; mañana esto puede venir de DB/API sin tocar la UI.
  return mockProperties;
}

export function getPropertyBySlug(slug: string): Property | undefined {
  const properties = getAllProperties();
  return properties.find((p) => p.slug === slug);
}


