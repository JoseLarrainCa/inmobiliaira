'use client';

import Button from '@/components/Button';
import PropertyCard from '@/components/PropertyCard';
import { Property } from '@/types/property';

interface FeaturedPropertiesProps {
  properties: Property[];
}

export default function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
  return (
    <section id="propiedades" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Propiedades Destacadas</h2>
          <p className="text-secondary">
            Descubre nuestra selección de propiedades premium
          </p>
        </div>
        <div className="properties-grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        <div className="section-cta">
          <Button href="/propiedades" variant="secondary">
            Ver Todas las Propiedades
          </Button>
        </div>
      </div>

      <style jsx>{`
        .section-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .section-header h2 {
          margin-bottom: var(--space-3);
        }

        .properties-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--space-6);
          margin-bottom: var(--space-8);
        }

        .section-cta {
          display: flex;
          justify-content: center;
          margin-top: var(--space-8);
        }

        @media (max-width: 768px) {
          .properties-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

