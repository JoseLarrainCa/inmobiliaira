'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  variant?: 'standard' | 'compact' | 'featured';
}

export default function PropertyCard({ property, variant = 'standard' }: PropertyCardProps) {
  const formatPrice = (price: number, currency: string) => {
    if (price === 0) {
      return 'Consultar precio';
    }
    if (currency === 'UF') {
      return `UF ${price.toLocaleString('es-CL')}`;
    }
    return `$${price.toLocaleString('es-CL')}`;
  };

  const formatSurface = (surface: number, type: string) => {
    const landTypes = ['terreno', 'estancia', 'campo', 'parcela', 'macrolote', 'reserva'];
    if (landTypes.includes(type) && surface > 0) {
      const hectares = surface / 10000;
      if (hectares >= 1) {
        return `${hectares.toLocaleString('es-CL', { maximumFractionDigits: 2 })} ha`;
      }
      return `${surface.toLocaleString('es-CL')} m²`;
    }
    return `${surface.toLocaleString('es-CL')} m²`;
  };

  const badgeText = {
    nuevo: 'Nuevo',
    destacado: 'Destacado',
    exclusivo: 'Exclusivo',
  };

  const operationText = {
    venta: 'Venta',
    arriendo: 'Arriendo',
  };

  const landTypes = ['terreno', 'estancia', 'campo', 'parcela', 'macrolote', 'reserva'];
  const isLandType = landTypes.includes(property.type);

  return (
    <Link href={`/propiedades/${property.slug}`} className="property-card">
      <div className="property-card-wrapper">
        <div className="property-card-image">
          <Image
            src={property.image}
            alt={property.title}
            width={800}
            height={600}
            className="property-image"
          />
          {property.badge && (
            <span className="property-badge">{badgeText[property.badge]}</span>
          )}
        </div>
        
        {/* Rectángulo de información debajo de la imagen */}
        <div className="property-info-box">
          <div className="property-price">
            {formatPrice(property.price, property.currency)}
          </div>
          
          <h3 className="property-title">{property.title}</h3>
          
          <p className="property-address">
            {property.address}, {property.comuna}
          </p>
          
          <div className="property-specs">
            {!isLandType && property.bedrooms > 0 && (
              <span className="spec-item">
                <svg className="spec-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                {property.bedrooms}d
              </span>
            )}
            
            {!isLandType && property.bathrooms > 0 && (
              <span className="spec-item">
                <svg className="spec-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
                {property.bathrooms}b
              </span>
            )}
            
            {!isLandType && property.parking && property.parking > 0 && (
              <span className="spec-item">
                <svg className="spec-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
                {property.parking}e
              </span>
            )}
            
            {property.surface > 0 && (
              <span className="spec-item">
                <svg className="spec-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                {formatSurface(property.surface, property.type)}
              </span>
            )}
          </div>
        </div>
      </div>
      
{/* Estilos en globals.css */}
    </Link>
  );
}

