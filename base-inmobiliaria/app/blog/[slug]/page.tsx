'use client';

import { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import BlogCard from '@/components/BlogCard';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }> | {
    slug: string;
  };
}

// Datos simulados para un artículo de blog específico
// En una aplicación real, esto se cargaría desde una API o CMS
const mockBlogPosts: Record<string, {
  mainImage: string;
  category: string;
  title: string;
  date: string;
  author: string;
  content: Array<{
    type: string;
    text?: string;
    src?: string;
    alt?: string;
    caption?: string;
    items?: string[];
    images?: Array<{ src: string; alt: string }>;
  }>;
}> = {
  'suiza-cerro-pichi-juan': {
    mainImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&q=80',
    category: 'EMPRENDIMIENTO, GENTE DEL SUR',
    title: 'La suiza del cerro Pichi Juan: Emprendimiento en Puerto Varas',
    date: 'diciembre 11, 2025',
    author: 'Por Duncan',
    content: [
      {
        type: 'paragraph',
        text: 'Hola, soy Claudia. Nací en el siglo pasado y desde 2009 vivo en Chile. Cuando llegué a Chile por primera vez, solo buscaba una pausa de tres meses de mi trabajo en Suiza y la oportunidad de aprender español. Nunca imaginé que encontraría los amores de mi vida en el extremo sur de América, un lugar que se sentiría más como hogar que cualquier otro.'
      },
      {
        type: 'paragraph',
        text: 'Bastaron solo unos días recorriendo caminos rurales, contemplando volcanes cubiertos de nieve y compartiendo con la calidez de la gente del sur para comprender algo profundo: Chile no sería solo un destino, sino el lugar donde construiría mi proyecto de vida.'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1606822452373-c8d19a27e02e?w=800&h=500&fit=crop&q=80',
        alt: 'Caballos en Puerto Varas',
        caption: 'De suiza aventurera a compañera en nuevos comienzos'
      },
      {
        type: 'paragraph',
        text: 'Con el paso del tiempo comprendí algo muy valioso: aquello que para mí fue un proceso de aprendizaje y crecimiento —establecerme, adaptarme, comprender una nueva cultura y encontrar un lugar al que llamaré hogar— para muchos extranjeros puede convertirse en un verdadero laberinto, lleno de dudas, trámites desconocidos y decisiones complejas.'
      },
      {
        type: 'paragraph',
        text: 'Hoy quiero acompañar especialmente a extranjeros que están explorando la idea de mudarse o que desean descubrir nuevas oportunidades de vida en el sur de Chile, en particular en la Región de Los Lagos y la Patagonia Norte. Mi trabajo nace de la combinación entre sensibilidad humana y conocimiento práctico del territorio, creando un puente entre la vida europea, más estructurada y planificada, y el estilo de vida chileno, más cercano, flexible y espontáneo.'
      },
      {
        type: 'h2',
        text: '¿Qué me hace única?'
      },
      {
        type: 'numbered-list',
        items: [
          '<strong>Conozco Chile desde la experiencia, no desde la teoría:</strong> viví profundamente, casi como una "chilena adoptada". No hablo desde los libros ni desde la teoría: viví todo el proceso, desde llegar sin conocer a nadie hasta comprender cómo funciona la vida cotidiana y el ritmo local.',
          '<strong>Idiomas y comprensión real del "choque cultural":</strong> Soy suiza alemana nativa, por lo que hablo suizo alemán, alemán, inglés, español y francés. Esto me permite conectar fácilmente con personas de diferentes países y culturas.',
          '<strong>Pasión por los caballos y las experiencias auténticas:</strong> Mi gran pasión son los caballos y la conexión con la naturaleza. Por eso ofrezco talleres y experiencias como equinoterapia, doma racional, conexión con el caballo y caminatas al monte del Pichi Juan.'
        ]
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1510793674688-669c5e3f4b4a?w=800&h=500&fit=crop&q=80',
        alt: 'Calles de Puerto Varas',
      },
      {
        type: 'h2',
        text: 'Servicios que ofrezco'
      },
      {
        type: 'numbered-list',
        items: [
          'Acompañamiento integral a extranjeros, apoyándolos en el idioma, la adaptación cultural y la vida cotidiana en Chile.',
          'Introducción a la vida rural chilena, con experiencias prácticas en huertos, animales, oficios tradicionales, artesanos y emprendedores locales.',
          'Búsqueda y asesoría en propiedades rurales, incluyendo parcelas, casas de campo y visitas guiadas a terrenos.',
          'Paseos, talleres y experiencias con caballos, orientadas al bienestar, la conexión emocional y el aprendizaje respetuoso.'
        ]
      },
      {
        type: 'paragraph',
        text: 'Si sientes el llamado de comenzar una nueva etapa en el sur de Chile, o simplemente quieres vivir una experiencia auténtica en la Patagonia, ¡estaré feliz de acompañarte en este camino!'
      },
      {
        type: 'paragraph',
        text: 'Con cariño, Claudia 👋'
      },
      {
        type: 'image-grid',
        images: [
          { src: 'https://images.unsplash.com/photo-1549728479-7f37e1964f43?w=400&h=300&fit=crop&q=80', alt: 'Caballo en campo' },
          { src: 'https://images.unsplash.com/photo-1620959846356-9d324e930960?w=400&h=300&fit=crop&q=80', alt: 'Paisaje con arcoíris' },
        ]
      }
    ],
  },
  'porvenir-tierra-del-fuego': {
    mainImage: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=800&fit=crop&q=80',
    category: 'HISTORIA, PATAGONIA',
    title: 'Porvenir, Tierra del Fuego: Fiebre del oro y legado ganadero',
    date: 'diciembre 9, 2025',
    author: 'Por Explorador Austral',
    content: [
      {
        type: 'paragraph',
        text: 'Porvenir, la capital de la provincia de Tierra del Fuego en Chile, es una ciudad con una rica historia ligada a la fiebre del oro y al desarrollo de la ganadería ovina. Fundada a finales del siglo XIX, atrajo a aventureros y colonos de diversas partes del mundo en busca de fortuna.'
      },
      {
        type: 'paragraph',
        text: 'La llegada de la fiebre del oro transformó la vida de la región, dejando un legado cultural y arquitectónico que aún se puede apreciar hoy en día. Sin embargo, fue la ganadería ovina la que consolidó el desarrollo económico de Porvenir, convirtiéndola en un importante centro de producción de lana y carne.'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1555109312-68c37d043425?w=800&h=500&fit=crop&q=80',
        alt: 'Ovejas en la Patagonia',
        caption: 'El legado ganadero de Tierra del Fuego'
      },
      {
        type: 'paragraph',
        text: 'Hoy, Porvenir es un destino turístico que combina historia, naturaleza y aventura. Los visitantes pueden explorar sus museos, disfrutar de la fauna local, como los pingüinos Rey, y recorrer los paisajes indómitos de Tierra del Fuego.'
      },
    ],
  },
  'calbuco-historia-belleza-natural': {
    mainImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&h=800&fit=crop&q=80',
    category: 'TURISMO, REGION DE LOS LAGOS',
    title: 'Calbuco: historia, belleza natural y calidad de vida en la ciudad de las aguas azules',
    date: 'octubre 30, 2025',
    author: 'Por Viajero del Sur',
    content: [
      {
        type: 'paragraph',
        text: 'Calbuco, conocida como la "ciudad de las aguas azules", es un encanto escondido en la Región de Los Lagos. Su rica historia colonial se mezcla con la impresionante belleza natural de sus fiordos, islas y volcanes cercanos. Es un lugar donde la tradición y la tranquilidad se encuentran.'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1623869966155-d14207919d36?w=800&h=500&fit=crop&q=80',
        alt: 'Calbuco, ciudad costera',
        caption: 'Un rincón lleno de historia y paisajes'
      },
      {
        type: 'paragraph',
        text: 'La calidad de vida en Calbuco es un atractivo para quienes buscan escapar del bullicio de las grandes ciudades. Su ambiente tranquilo, la cercanía con la naturaleza y la amabilidad de su gente hacen de este un lugar ideal para vivir o visitar.'
      },
      {
        type: 'paragraph',
        text: 'Además, la gastronomía local, basada en productos del mar, es un deleite para los paladares más exigentes. No te pierdas la oportunidad de probar los mariscos frescos y los platos típicos de la zona.'
      },
    ],
  },
  'proceso-adquisicion-inmueble-chile': {
    mainImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=800&fit=crop&q=80',
    category: 'INVERSION, ASESORÍA LEGAL',
    title: 'Proceso de adquisición de un inmueble en Chile',
    date: 'septiembre 29, 2025',
    author: 'Por Asesor Legal Inmobiliario',
    content: [
      {
        type: 'paragraph',
        text: 'Adquirir un inmueble en Chile puede parecer un proceso complejo, pero con la asesoría adecuada, puede ser una experiencia fluida y segura. Desde la búsqueda de la propiedad hasta la inscripción en el Conservador de Bienes Raíces, cada etapa es crucial.'
      },
      {
        type: 'paragraph',
        text: 'El primer paso es la oferta de compra, donde se establecen las condiciones iniciales de la transacción. Luego, se procede a la firma de la promesa de compraventa, un documento legal que formaliza el acuerdo entre comprador y vendedor.'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1582213782179-e0d2913f9882?w=800&h=500&fit=crop&q=80',
        alt: 'Documentos legales',
        caption: 'Pasos clave en la adquisición de propiedades'
      },
      {
        type: 'paragraph',
        text: 'La escritura de compraventa es el documento final que transfiere la propiedad del inmueble. Es fundamental que este proceso sea revisado por abogados especializados para asegurar que todos los aspectos legales estén en orden y proteger los intereses de ambas partes.'
      },
      {
        type: 'paragraph',
        text: 'Finalmente, la inscripción en el Conservador de Bienes Raíces es el paso que formaliza legalmente la propiedad a nombre del nuevo dueño. Un asesor inmobiliario puede guiarte a través de todas estas etapas, facilitando la documentación y los trámites necesarios.'
      },
    ],
  },
};

// Artículos relacionados simulados
const relatedPosts = [
  {
    slug: 'porvenir-tierra-del-fuego',
    title: 'Porvenir, Tierra del Fuego: Fiebre del oro y legado ganadero',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop&q=80',
    date: 'diciembre 9, 2025',
    description: 'Explora la historia de Porvenir, un lugar marcado por la fiebre del oro y la herencia de la actividad ganadera en la Patagonia.',
  },
  {
    slug: 'calbuco-historia-belleza-natural',
    title: 'Calbuco: historia, belleza natural y calidad de vida en la ciudad de las aguas azules',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop&q=80',
    date: 'octubre 30, 2025',
    description: 'Un recorrido por Calbuco, una ciudad con rica historia, impresionantes paisajes naturales y una alta calidad de vida.',
  },
];


export default function BlogPostPage({ params }: BlogPostPageProps) {
  // Manejar params tanto si es Promise como si es objeto directo (compatibilidad con diferentes versiones de Next.js)
  const resolvedParams = params instanceof Promise ? use(params) : params;
  const { slug } = resolvedParams;
  const post = mockBlogPosts[slug as keyof typeof mockBlogPosts];

  if (!post) {
    return (
      <div className="blog-post-page">
        <div className="container">
          <h1 className="blog-post-title">Artículo no encontrado</h1>
          <p className="blog-post-intro">Lo sentimos, el artículo que buscas no existe.</p>
          <div className="blog-post-footer">
            <Link href="/blog" className="blog-back-link">
              ← Volver al blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      <div className="blog-post-header">
        <div className="blog-header-image-container">
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            style={{ objectFit: 'cover' }}
            priority
            className="blog-header-image"
          />
          <div className="blog-header-overlay"></div>
        </div>
        <div className="blog-header-content">
          <div className="container">
            <span className="blog-category">{post.category}</span>
            <h1 className="blog-post-title-header">
              {post.title}
            </h1>
            <div className="blog-post-meta">
              <span>{post.date}</span>
              <span>{post.author}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-post-main-content">
        <div className="container">
          <div className="blog-content-body">
            {post.content.map((block, index) => {
              if (block.type === 'paragraph') {
                return <p key={index}>{block.text}</p>;
              }
              if (block.type === 'h2') {
                return <h2 key={index}>{block.text}</h2>;
              }
              if (block.type === 'h3') {
                return <h3 key={index}>{block.text}</h3>;
              }
              if (block.type === 'image') {
                return (
                  <div key={index} className="blog-inline-image">
                    <Image
                      src={block.src!}
                      alt={block.alt!}
                      width={800}
                      height={500}
                      style={{ objectFit: 'cover' }}
                    />
                    {block.caption && <span className="image-caption">{block.caption}</span>}
                  </div>
                );
              }
              if (block.type === 'image-grid') {
                return (
                  <div key={index} className="blog-image-grid">
                    {block.images!.map((img, imgIndex) => (
                      <div key={imgIndex} className="blog-grid-item">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={400}
                          height={300}
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                    ))}
                  </div>
                );
              }
              if (block.type === 'numbered-list') {
                return (
                  <ol key={index}>
                    {block.items!.map((item, itemIndex) => (
                      <li key={itemIndex} dangerouslySetInnerHTML={{ __html: item }} />
                    ))}
                  </ol>
                );
              }
              return null;
            })}
          </div>

          <div className="blog-share-section">
            <span>Compartir este artículo:</span>
            <div className="social-icons">
              <a href="#" aria-label="Share on Facebook"><svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
              <a href="#" aria-label="Share on Twitter"><svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a>
              <a href="#" aria-label="Share on LinkedIn"><svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
              <a href="#" aria-label="Share on WhatsApp"><svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
            </div>
          </div>

          <div className="related-posts-section">
            <h2 className="related-posts-title">Artículos Relacionados</h2>
            <div className="related-posts-grid">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} {...relatedPost} />
              ))}
            </div>
            <div className="blog-post-footer">
              <Link href="/blog" className="blog-back-link">
                Volver al blog
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .blog-post-page {
          min-height: 100vh;
          background: var(--color-bg-primary);
          color: var(--color-text-primary);
          padding-bottom: var(--space-16);
        }

        .blog-post-header {
          position: relative;
          height: 60vh;
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-12);
        }

        .blog-header-image-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .blog-header-image {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        .blog-header-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.2));
          z-index: 1;
        }

        .blog-header-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          max-width: 800px;
          padding: 0 var(--container-padding);
        }

        .blog-category {
          display: inline-block;
          background: var(--color-primary);
          color: var(--color-text-inverse);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: var(--space-2);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .blog-post-title-header {
          font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
          font-size: 3.5rem;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: var(--space-4);
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
          color: white;
        }

        .blog-post-meta {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.9rem;
          display: flex;
          justify-content: center;
          gap: var(--space-4);
        }

        .blog-post-main-content {
          padding-top: var(--space-8);
        }

        .blog-content-body {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 var(--container-padding);
          line-height: 1.8;
          font-size: 1.1rem;
        }

        .blog-content-body p {
          margin-bottom: var(--space-6);
        }

        .blog-content-body h2 {
          font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
          font-size: 2.25rem;
          font-weight: 600;
          margin-top: var(--space-10);
          margin-bottom: var(--space-6);
          color: var(--color-primary);
        }

        .blog-content-body h3 {
          font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
          font-size: 1.75rem;
          font-weight: 600;
          margin-top: var(--space-8);
          margin-bottom: var(--space-4);
          color: var(--color-primary-light);
        }

        .blog-content-body ol {
          list-style: decimal;
          margin-left: var(--space-6);
          margin-bottom: var(--space-6);
        }

        .blog-content-body ol li {
          margin-bottom: var(--space-4);
          line-height: 1.8;
        }

        .blog-content-body a {
          color: var(--color-secondary);
          text-decoration: underline;
        }

        .blog-inline-image {
          margin: var(--space-8) 0;
          text-align: center;
        }

        .blog-inline-image img {
          border-radius: var(--radius-md);
          max-width: 100%;
          height: auto;
        }

        .image-caption {
          display: block;
          margin-top: var(--space-2);
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          font-style: italic;
        }

        .blog-image-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-4);
          margin: var(--space-8) 0;
        }

        .blog-grid-item img {
          border-radius: var(--radius-md);
          width: 100%;
          height: auto;
        }

        .blog-share-section {
          max-width: 800px;
          margin: var(--space-16) auto var(--space-12);
          padding: var(--space-6) var(--container-padding);
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 1rem;
          color: var(--color-text-secondary);
        }

        .social-icons {
          display: flex;
          gap: var(--space-3);
        }

        .social-icons a {
          color: var(--color-text-secondary);
          transition: color 0.3s ease;
        }

        .social-icons a:hover {
          color: var(--color-primary);
        }

        .related-posts-section {
          max-width: 1000px;
          margin: 0 auto;
          padding: var(--space-12) var(--container-padding);
          background: var(--color-bg-secondary);
          border-radius: var(--radius-lg);
          margin-top: var(--space-12);
        }

        .related-posts-title {
          font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
          font-size: 2rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: var(--space-8);
          color: var(--color-text-primary);
        }

        .related-posts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-6);
          margin-bottom: var(--space-8);
        }
        
        .blog-post-footer {
          margin-top: var(--space-12);
          padding-top: var(--space-8);
          border-top: 1px solid var(--color-border);
          text-align: center;
        }

        .blog-back-link {
          display: inline-block;
          color: var(--color-primary);
          font-weight: 600;
          text-decoration: none;
          transition: color 0.3s ease, transform 0.2s ease;
        }

        .blog-back-link:hover {
          color: var(--color-primary-dark);
          transform: translateX(-4px);
        }

        @media (max-width: 768px) {
          .blog-post-header {
            height: 40vh;
            min-height: 250px;
            margin-bottom: var(--space-8);
          }

          .blog-post-title-header {
            font-size: 2rem;
          }

          .blog-post-meta {
            font-size: 0.8rem;
          }

          .blog-content-body {
            font-size: 1rem;
            padding: 0 var(--space-4);
          }

          .blog-content-body h2 {
            font-size: 1.75rem;
            margin-top: var(--space-8);
            margin-bottom: var(--space-4);
          }

          .blog-content-body h3 {
            font-size: 1.5rem;
            margin-top: var(--space-6);
            margin-bottom: var(--space-3);
          }
          
          .blog-inline-image {
            margin: var(--space-6) 0;
          }

          .blog-image-grid {
            grid-template-columns: 1fr;
            margin: var(--space-6) 0;
          }

          .blog-share-section {
            flex-direction: column;
            gap: var(--space-4);
            margin: var(--space-10) auto var(--space-8);
            padding: var(--space-4);
            text-align: center;
          }

          .related-posts-section {
            padding: var(--space-8) var(--space-4);
            margin-top: var(--space-8);
          }

          .related-posts-title {
            font-size: 1.75rem;
            margin-bottom: var(--space-6);
          }
          
          .related-posts-grid {
            grid-template-columns: 1fr;
            gap: var(--space-4);
          }
          
          .blog-post-footer {
            margin-top: var(--space-8);
            padding-top: var(--space-6);
          }
        }
      `}</style>
    </div>
  );
}
