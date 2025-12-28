'use client';

import { useEffect, useState } from 'react';
import PropertyCard from '@/components/PropertyCard';
import { Property, PropertyOperation, PropertyType } from '@/types/property';

export default function PropiedadesPage() {
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const [operation, setOperation] = useState<PropertyOperation | 'all'>('all');
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>('all');
  const [comuna, setComuna] = useState<string>('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000000 });
  const [bedrooms, setBedrooms] = useState<number>(0);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        setHasError(false);
        setIsLoading(true);

        const res = await fetch('/api/properties', { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch properties');
        const data = (await res.json()) as Property[];

        if (!isMounted) return;
        setAllProperties(data);
      } catch {
        if (!isMounted) return;
        setHasError(true);
      } finally {
        if (!isMounted) return;
        setIsLoading(false);
      }
    }

    void load();
    return () => {
      isMounted = false;
    };
  }, []);

  // Filtrar propiedades
  const filteredProperties = allProperties.filter((property) => {
    if (operation !== 'all' && property.operation !== operation) return false;
    if (propertyType !== 'all' && property.type !== propertyType) return false;
    if (comuna !== 'all' && property.comuna !== comuna) return false;
    if (bedrooms > 0 && property.bedrooms < bedrooms) return false;
    
    // Convertir precio a CLP para comparar
    const priceInCLP = property.currency === 'UF' ? property.price * 37000 : property.price;
    if (priceInCLP < priceRange.min || priceInCLP > priceRange.max) return false;
    
    return true;
  });

  const comunas = ['Las Condes', 'Providencia', 'Vitacura', 'La Reina', 'Ñuñoa', 'Lo Barnechea'];

  return (
    <div className="marketplace-page">
      <div className="marketplace-header">
        <div className="container">
          <h1>Propiedades en Chile</h1>
          <p className="text-secondary">
            {filteredProperties.length} propiedades encontradas
          </p>
        </div>
      </div>

      <div className="marketplace-content">
        <div className="container">
          <div className="marketplace-layout">
            {/* Sidebar con filtros */}
            <aside className="filters-sidebar">
              <div className="filter-section">
                <h3 className="filter-title">Tipo de Operación</h3>
                <div className="filter-tabs">
                  <button
                    className={`filter-tab ${operation === 'all' ? 'active' : ''}`}
                    onClick={() => setOperation('all')}
                  >
                    Todas
                  </button>
                  <button
                    className={`filter-tab ${operation === 'venta' ? 'active' : ''}`}
                    onClick={() => setOperation('venta')}
                  >
                    Venta
                  </button>
                  <button
                    className={`filter-tab ${operation === 'arriendo' ? 'active' : ''}`}
                    onClick={() => setOperation('arriendo')}
                  >
                    Arriendo
                  </button>
                </div>
              </div>

              <div className="filter-section">
                <h3 className="filter-title">Tipo de Propiedad</h3>
                <select
                  className="filter-select"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as PropertyType | 'all')}
                >
                  <option value="all">Todas</option>
                  <option value="casa">Casa</option>
                  <option value="departamento">Departamento</option>
                  <option value="terreno">Terreno</option>
                  <option value="oficina">Oficina</option>
                </select>
              </div>

              <div className="filter-section">
                <h3 className="filter-title">Comuna</h3>
                <select
                  className="filter-select"
                  value={comuna}
                  onChange={(e) => setComuna(e.target.value)}
                >
                  <option value="all">Todas las comunas</option>
                  {comunas.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-section">
                <h3 className="filter-title">Dormitorios</h3>
                <div className="filter-buttons">
                  {[0, 1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      className={`filter-button ${bedrooms === num ? 'active' : ''}`}
                      onClick={() => setBedrooms(num)}
                    >
                      {num === 0 ? 'Todos' : `${num}+`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <h3 className="filter-title">Rango de Precio</h3>
                <div className="price-inputs">
                  <input
                    type="number"
                    placeholder="Mínimo"
                    className="filter-input"
                    value={priceRange.min || ''}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, min: Number(e.target.value) })
                    }
                  />
                  <span>-</span>
                  <input
                    type="number"
                    placeholder="Máximo"
                    className="filter-input"
                    value={priceRange.max || ''}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, max: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <button
                className="btn btn-secondary w-full"
                onClick={() => {
                  setOperation('all');
                  setPropertyType('all');
                  setComuna('all');
                  setBedrooms(0);
                  setPriceRange({ min: 0, max: 1000000000 });
                }}
              >
                Limpiar Filtros
              </button>
            </aside>

            {/* Resultados */}
            <div className="results-section">
              {isLoading ? (
                <div className="empty-state">
                  <h3>Cargando propiedades…</h3>
                  <p>Por favor, espera un momento.</p>
                </div>
              ) : hasError ? (
                <div className="empty-state">
                  <h3>No fue posible cargar las propiedades</h3>
                  <p>Por favor, recarga la página o intenta nuevamente más tarde.</p>
                </div>
              ) : filteredProperties.length === 0 ? (
                <div className="empty-state">
                  <svg
                    className="empty-icon"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <h3>No encontramos propiedades con estos filtros</h3>
                  <p>Intenta ampliar tu búsqueda o cambiar los filtros</p>
                </div>
              ) : (
                <div className="properties-grid">
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .marketplace-header {
          background: var(--color-bg-secondary);
          padding: var(--space-12) 0 var(--space-8);
        }

        .marketplace-header h1 {
          margin-bottom: var(--space-2);
        }

        .marketplace-content {
          padding: var(--space-12) 0;
        }

        .marketplace-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: var(--space-8);
        }

        .filters-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .filter-section {
          background: white;
          padding: var(--space-4);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
        }

        .filter-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: var(--space-3);
          color: var(--color-text-primary);
        }

        .filter-tabs {
          display: flex;
          gap: var(--space-2);
        }

        .filter-tab {
          flex: 1;
          padding: var(--space-2) var(--space-3);
          border: 2px solid var(--color-border);
          background: white;
          border-radius: var(--radius-md);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .filter-tab:hover {
          border-color: var(--color-primary);
        }

        .filter-tab.active {
          background: var(--color-primary);
          color: white;
          border-color: var(--color-primary);
        }

        .filter-select {
          width: 100%;
          padding: var(--space-2) var(--space-3);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          cursor: pointer;
          transition: border-color var(--transition-base);
        }

        .filter-select:focus {
          outline: none;
          border-color: var(--color-primary);
        }

        .filter-buttons {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-2);
        }

        .filter-button {
          padding: var(--space-2);
          border: 2px solid var(--color-border);
          background: white;
          border-radius: var(--radius-md);
          font-weight: 500;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .filter-button:hover {
          border-color: var(--color-primary);
        }

        .filter-button.active {
          background: var(--color-primary);
          color: white;
          border-color: var(--color-primary);
        }

        .price-inputs {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .filter-input {
          flex: 1;
          padding: var(--space-2);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
        }

        .filter-input:focus {
          outline: none;
          border-color: var(--color-primary);
        }

        .results-section {
          min-height: 400px;
        }

        .properties-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--space-6);
        }

        .empty-state {
          text-align: center;
          padding: var(--space-16);
          color: var(--color-text-secondary);
        }

        .empty-icon {
          width: 4rem;
          height: 4rem;
          margin: 0 auto var(--space-4);
          color: var(--color-text-tertiary);
        }

        .empty-state h3 {
          font-size: 1.5rem;
          margin-bottom: var(--space-2);
          color: var(--color-text-primary);
        }

        @media (max-width: 1024px) {
          .marketplace-layout {
            grid-template-columns: 1fr;
          }

          .filters-sidebar {
            position: static;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: var(--space-4);
          }
        }

        @media (max-width: 768px) {
          .filters-sidebar {
            grid-template-columns: 1fr;
          }

          .properties-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

