export type PropertyOperation = 'venta' | 'arriendo';
export type PropertyType = 'casa' | 'departamento' | 'terreno' | 'oficina' | 'estancia' | 'campo' | 'parcela' | 'macrolote' | 'reserva';
export type PropertyBadge = 'nuevo' | 'destacado' | 'exclusivo';

export interface Property {
  id: string;
  title: string;
  address: string;
  comuna: string;
  region: string;
  price: number;
  currency: 'CLP' | 'UF';
  operation: PropertyOperation;
  type: PropertyType;
  description: string;
  descriptionFull?: string;
  image: string;
  images: string[];
  videoUrl?: string;
  bedrooms: number;
  bathrooms: number;
  parking?: number;
  surface: number;
  surfaceTotal?: number;
  badge?: PropertyBadge;
  isFavorite?: boolean;
  slug: string;
  features?: {
    yearBuilt?: number;
    orientation?: string;
    floors?: number;
    furnished?: boolean;
    petsAllowed?: boolean;
    heating?: string;
    storage?: number;
  };
  amenities?: {
    elevator?: boolean;
    concierge?: boolean;
    gym?: boolean;
    pool?: boolean;
    bbq?: boolean;
    greenAreas?: boolean;
  };
  location?: {
    lat: number;
    lng: number;
  };
  agent?: {
    name: string;
    phone: string;
    email: string;
    photo?: string;
  };
}

export interface SearchFilters {
  operation?: PropertyOperation;
  propertyTypes?: PropertyType[];
  location?: {
    region?: string;
    comuna?: string;
  };
  priceRange?: {
    min: number;
    max: number;
  };
  bedrooms?: number;
  bathrooms?: number;
  surfaceRange?: {
    min: number;
    max: number;
  };
}

