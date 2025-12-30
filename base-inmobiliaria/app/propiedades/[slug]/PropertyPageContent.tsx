'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/Button';
import PropertyCard from '@/components/PropertyCard';
import { Property } from '@/types/property';

export default function PropertyPageContent({
  property,
  relatedProperties,
}: {
  property: Property;
  relatedProperties: Property[];
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    celular: '',
    mensaje: `Hola, estoy interesado en la propiedad "${property.title}" y me gustaría recibir más información.`,
  });

  const formatPrice = (price: number, currency: string) => {
    if (price === 0) {
      return 'Consultar precio';
    }
    if (currency === 'UF') {
      return `UF ${price.toLocaleString('es-CL')}`;
    }
    return `CLP${price.toLocaleString('es-CL')}`;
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

  const operationText = {
    venta: 'Venta',
    arriendo: 'Arriendo',
  };

  const typeText = {
    casa: 'Casa',
    departamento: 'Departamento',
    terreno: 'Terreno',
    oficina: 'Oficina',
    estancia: 'Estancia',
    campo: 'Campo',
    parcela: 'Parcela',
    macrolote: 'Macrolote',
    reserva: 'Reserva',
  };

  const landTypes = ['terreno', 'estancia', 'campo', 'parcela', 'macrolote', 'reserva'];
  const isLandType = landTypes.includes(property.type);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de envío del formulario
    alert('¡Gracias por tu interés! Te contactaremos pronto.');
  };

  // Parsear la descripción para mostrar formato markdown simple
  const renderDescription = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <h3 key={index} className="description-subtitle">{line.replace(/\*\*/g, '')}</h3>;
      }
      if (line.startsWith('• ')) {
        return <li key={index} className="description-list-item">{line.substring(2)}</li>;
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return <p key={index} className="description-paragraph">{line}</p>;
    });
  };

  return (
    <div className="property-detail-page">
      {/* Breadcrumb */}
      <nav className="breadcrumb-nav">
        <div className="container">
          <Link href="/">Inicio</Link>
          <span className="separator">&gt;</span>
          <Link href="/propiedades">Propiedades</Link>
          <span className="separator">&gt;</span>
          <Link href={`/propiedades?type=${property.type}`}>{typeText[property.type]}s</Link>
          <span className="separator">&gt;</span>
          <span className="current">{property.title}</span>
        </div>
      </nav>

      {/* Header con título y precio */}
      <header className="property-header-section">
        <div className="container">
          <h1>{property.title}</h1>
          <div className="price-row">
            <span className="price">{formatPrice(property.price, property.currency)}</span>
            <div className="currency-selector">
              <span className="currency-label">Peso chileno (CLP) - CLP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="main-content-section">
        <div className="container">
          <div className="content-grid">
            {/* Columna izquierda - Video y Descripción */}
            <div className="left-column">
              {/* Video de YouTube */}
              {property.videoUrl && (
                <div className="video-container">
                  <iframe
                    src="https://www.youtube.com/embed/EJY9b1sR8yY"
                    title={`Video de ${property.title}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {/* Especificaciones rápidas */}
              <section className="specs-bar">
                <div className="container">
                  <div className="specs-grid">
                    {property.bedrooms > 0 && (
                      <div className="spec-item">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span className="spec-value">{property.bedrooms}</span>
                        <span className="spec-label">Dormitorios</span>
                      </div>
                    )}
                    {property.bathrooms > 0 && (
                      <div className="spec-item">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                        </svg>
                        <span className="spec-value">{property.bathrooms}</span>
                        <span className="spec-label">Baños</span>
                      </div>
                    )}
                    {property.parking && property.parking > 0 && (
                      <div className="spec-item">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                        </svg>
                        <span className="spec-value">{property.parking}</span>
                        <span className="spec-label">Estacionamientos</span>
                      </div>
                    )}
                    {property.surface > 0 && (
                      <div className="spec-item">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                        </svg>
                        <span className="spec-value">{formatSurface(property.surface, property.type)}</span>
                        <span className="spec-label">Superficie</span>
                      </div>
                    )}
                    {property.surfaceTotal && property.surfaceTotal > 0 && property.surfaceTotal !== property.surface && (
                      <div className="spec-item">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                        <span className="spec-value">{formatSurface(property.surfaceTotal, property.type)}</span>
                        <span className="spec-label">Terreno Total</span>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Descripción de la propiedad */}
              <article className="description-section">
                <h2>{property.title}</h2>
                <div className="description-content">
                  {property.descriptionFull ? renderDescription(property.descriptionFull) : <p>{property.description}</p>}
                </div>
              </article>
            </div>

            {/* Columna derecha - Galería y Formulario */}
            <div className="right-column">
              {/* Galería de imágenes */}
              <div className="gallery-section">
                <div className="main-gallery-image">
                  <Image
                    src={property.images[selectedImage]}
                    alt={`${property.title} - Imagen ${selectedImage + 1}`}
                    width={600}
                    height={400}
                    className="gallery-main-img"
                    priority
                  />
                  <button className="gallery-zoom-btn">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </button>
                  <div className="property-badge-overlay">
                    <span className="badge-type">{typeText[property.type].toUpperCase()}</span>
                    <span className="badge-title">{property.title.toUpperCase()}</span>
                    <span className="badge-location">{property.comuna} - {property.region}</span>
                  </div>
                </div>
                
                <div className="thumbnail-row">
                  {property.images.slice(0, 5).map((image, index) => (
                    <button
                      key={index}
                      className={`thumbnail-btn ${selectedImage === index ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <Image
                        src={image}
                        alt={`${property.title} - Miniatura ${index + 1}`}
                        width={100}
                        height={75}
                        className="thumbnail-img"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Formulario de contacto */}
              <div className="contact-form-section">
                <h3>Solicita más información</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="nombre">Nombre completo <span className="required">*</span></label>
                    <input
                      type="text"
                      id="nombre"
                      placeholder="Nombre"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Apellido"
                      value={formData.apellido}
                      onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email <span className="required">*</span></label>
                    <input
                      type="email"
                      id="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="celular">Celular <span className="required">*</span></label>
                    <div className="phone-input">
                      <select className="country-code" defaultValue="+56">
                        <option value="+56">Chile (+56)</option>
                      </select>
                      <input
                        type="tel"
                        id="celular"
                        placeholder="9 1234 5678"
                        value={formData.celular}
                        onChange={(e) => setFormData({ ...formData, celular: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="mensaje">Mensaje</label>
                    <textarea
                      id="mensaje"
                      rows={4}
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    />
                  </div>
                  <Button type="submit" className="submit-btn">
                    Enviar
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Propiedades Relacionadas */}
      {relatedProperties.length > 0 && (
        <section className="related-section">
          <div className="container">
            <h2>Propiedades relacionadas</h2>
            <div className="related-grid">
              {relatedProperties.map((relatedProperty) => (
                <PropertyCard key={relatedProperty.id} property={relatedProperty} />
              ))}
            </div>
          </div>
        </section>
      )}

      <style jsx>{`
        .property-detail-page {
          background: var(--color-bg);
          min-height: 100vh;
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 var(--space-4);
        }

        /* Breadcrumb */
        .breadcrumb-nav {
          background: var(--color-bg-secondary);
          padding: var(--space-3) 0;
          border-bottom: 1px solid var(--color-border);
        }

        .breadcrumb-nav .container {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: 0.875rem;
          flex-wrap: wrap;
        }

        .breadcrumb-nav a {
          color: var(--color-text-secondary);
          text-decoration: none;
          transition: color 0.2s;
        }

        .breadcrumb-nav a:hover {
          color: var(--color-primary);
        }

        .breadcrumb-nav .separator {
          color: var(--color-text-muted);
        }

        .breadcrumb-nav .current {
          color: var(--color-text-primary);
          font-weight: 500;
        }

        /* Header */
        .property-header-section {
          background: white;
          padding: var(--space-6) 0;
          border-bottom: 1px solid var(--color-border);
        }

        .property-header-section h1 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--color-text-primary);
          margin-bottom: var(--space-4);
        }

        .price-row {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .price {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-text-primary);
        }

        .currency-selector {
          background: var(--color-bg-secondary);
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }

        /* Main Content */
        .main-content-section {
          padding: var(--space-8) 0;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 450px;
          gap: var(--space-8);
        }

        /* Video Container */
        .video-container {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%;
          margin-bottom: var(--space-8);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }

        .video-container iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }

        /* Description Section */
        .description-section {
          background: white;
          padding: var(--space-8);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .description-section h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: var(--space-6);
          padding-bottom: var(--space-4);
          border-bottom: 2px solid var(--color-secondary);
        }

        .description-content {
          color: var(--color-text-secondary);
          line-height: 1.8;
        }

        .description-content :global(.description-subtitle) {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin: var(--space-6) 0 var(--space-3);
        }

        .description-content :global(.description-paragraph) {
          margin-bottom: var(--space-3);
        }

        .description-content :global(.description-list-item) {
          margin-left: var(--space-4);
          margin-bottom: var(--space-2);
          list-style-type: disc;
        }

        /* Gallery Section */
        .gallery-section {
          margin-bottom: var(--space-6);
        }

        .main-gallery-image {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin-bottom: var(--space-3);
        }

        .gallery-main-img {
          width: 100%;
          height: 300px;
          object-fit: cover;
        }

        .gallery-zoom-btn {
          position: absolute;
          top: var(--space-3);
          right: var(--space-3);
          background: rgba(0, 0, 0, 0.5);
          border: none;
          border-radius: var(--radius-md);
          padding: var(--space-2);
          cursor: pointer;
          color: white;
          transition: background 0.2s;
        }

        .gallery-zoom-btn:hover {
          background: rgba(0, 0, 0, 0.7);
        }

        .property-badge-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
          padding: var(--space-6) var(--space-4) var(--space-4);
          color: white;
        }

        .badge-type {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-secondary);
          margin-bottom: var(--space-1);
        }

        .badge-title {
          display: block;
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: var(--space-1);
        }

        .badge-location {
          display: block;
          font-size: 0.875rem;
          opacity: 0.9;
        }

        .thumbnail-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: var(--space-2);
        }

        .thumbnail-btn {
          border: 3px solid transparent;
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.2s, transform 0.2s;
          padding: 0;
          background: none;
        }

        .thumbnail-btn:hover {
          transform: scale(1.05);
        }

        .thumbnail-btn.active {
          border-color: var(--color-primary);
        }

        .thumbnail-img {
          width: 100%;
          height: 60px;
          object-fit: cover;
          display: block;
        }

        /* Contact Form */
        .contact-form-section {
          background: white;
          padding: var(--space-6);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .contact-form-section h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: var(--space-6);
          text-align: center;
        }

        .form-group {
          margin-bottom: var(--space-4);
        }

        .form-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-text-primary);
          margin-bottom: var(--space-2);
        }

        .required {
          color: var(--color-accent);
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: var(--space-3);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(20, 83, 45, 0.1);
        }

        .input-with-icon {
          position: relative;
        }

        .input-with-icon svg {
          position: absolute;
          left: var(--space-3);
          top: 50%;
          transform: translateY(-50%);
          color: var(--color-text-muted);
        }

        .input-with-icon input {
          padding-left: var(--space-10);
        }

        .phone-input {
          display: flex;
          gap: var(--space-2);
        }

        .country-code {
          width: 125px !important;
          padding: var(--space-3);
          padding-right: var(--space-8);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          background: white;
          flex-shrink: 0;
          cursor: pointer;
        }

        .phone-input input {
          flex: 1;
          min-width: 0;
          width: auto !important;
          padding: var(--space-3);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
        }

        .contact-form-section :global(.submit-btn) {
          width: 100%;
          background: var(--color-accent);
          color: white;
          padding: var(--space-4);
          font-size: 1rem;
          font-weight: 600;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: background 0.2s;
        }

        .contact-form-section :global(.submit-btn:hover) {
          background: var(--color-accent-dark);
        }

        /* Specs Bar */
        .specs-bar {
          background: var(--color-bg-secondary);
          padding: var(--space-6) 0;
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }

        .specs-grid {
          display: flex;
          justify-content: center;
          gap: var(--space-12);
          flex-wrap: wrap;
        }

        .spec-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .spec-item svg {
          color: var(--color-primary);
          margin-bottom: var(--space-2);
        }

        .spec-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-text-primary);
        }

        .spec-label {
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }

        /* Related Section */
        .related-section {
          padding: var(--space-16) 0;
          background: white;
        }

        .related-section h2 {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-text-primary);
          margin-bottom: var(--space-8);
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .content-grid {
            grid-template-columns: 1fr 400px;
          }
        }

        @media (max-width: 1024px) {
          .content-grid {
            grid-template-columns: 1fr;
          }

          .right-column {
            order: -1;
          }

          .gallery-section {
            max-width: 600px;
            margin: 0 auto var(--space-6);
          }

          .related-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .property-header-section h1 {
            font-size: 1.5rem;
          }

          .price {
            font-size: 1.5rem;
          }

          .price-row {
            flex-direction: column;
            align-items: flex-start;
          }

          .favorite-btn {
            margin-left: 0;
          }

          .specs-grid {
            gap: var(--space-6);
          }

          .related-grid {
            grid-template-columns: 1fr;
          }

          .thumbnail-row {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
