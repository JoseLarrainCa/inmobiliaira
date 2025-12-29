'use client';

import { useState } from 'react';
import PropertyCard from '@/components/PropertyCard';
import { PropertyOperation, PropertyType } from '@/types/property';
import { getAllProperties } from '@/lib/properties';

export default function PropiedadesPage() {
  // Carga síncrona directa (sin fetch HTTP)
  const allProperties = getAllProperties();

  const [operation, setOperation] = useState<PropertyOperation | 'all'>('all');
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>('all');
  const [comuna, setComuna] = useState<string>('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000000 });
  const [bedrooms, setBedrooms] = useState<number>(0);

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

  const comunas = ['Puerto Natales', 'El Calafate', 'Paillaco', 'Osorno', 'Coyhaique', 'Puerto Varas', 'Valdivia', 'Temuco', 'Punta Arenas', 'Castro'];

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
            {/* Barra horizontal de filtros */}
            <div className="filters-bar">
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
                  <option value="estancia">Estancia</option>
                  <option value="campo">Campo</option>
                  <option value="parcela">Parcela</option>
                  <option value="macrolote">Macrolote</option>
                  <option value="reserva">Reserva</option>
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
                className="btn btn-secondary filter-clear-btn"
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
            </div>

            {/* Resultados */}
            <div className="results-section">
              {filteredProperties.length === 0 ? (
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
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .filters-bar {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-4);
          background: white;
          padding: var(--space-4);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          align-items: flex-start;
        }

        .filter-section {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          min-width: fit-content;
          flex-shrink: 0;
        }

        .filter-title {
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: var(--space-2);
          color: var(--color-text-primary);
          white-space: nowrap;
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
          min-width: 150px;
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
          display: flex;
          flex-wrap: wrap;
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
          width: 100px;
          padding: var(--space-2);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
        }

        .filter-input:focus {
          outline: none;
          border-color: var(--color-primary);
        }

        .filter-clear-btn {
          align-self: flex-end;
          padding: var(--space-2) var(--space-4);
          font-size: 0.875rem;
          margin-left: auto;
          white-space: nowrap;
          height: fit-content;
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
          .filters-bar {
            gap: var(--space-3);
          }

          .filter-section {
            min-width: 140px;
          }

          .filter-select {
            min-width: 140px;
          }
        }

        @media (max-width: 768px) {
          .filters-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .filter-section {
            width: 100%;
          }

          .filter-select {
            width: 100%;
            min-width: 100%;
          }

          .filter-buttons {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
          }

          .price-inputs {
            flex-direction: column;
            align-items: stretch;
          }

          .filter-input {
            width: 100%;
          }

          .filter-clear-btn {
            align-self: stretch;
            margin-left: 0;
            width: 100%;
          }

          .properties-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

