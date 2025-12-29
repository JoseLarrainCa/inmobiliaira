'use client';

import BlogCard from '@/components/BlogCard';
import Button from '@/components/Button';

const blogPosts = [
  {
    slug: 'suiza-cerro-pichi-juan',
    title: 'La suiza del cerro Pichi Juan: Emprendimiento en Puerto Varas',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&q=80',
    date: 'diciembre 11, 2025',
    description: 'Descubre un emprendimiento único en Puerto Varas, inspirado en la belleza suiza y la majestuosidad del cerro Pichi Juan.',
  },
  {
    slug: 'porvenir-tierra-del-fuego',
    title: 'Porvenir, Tierra del Fuego: Fiebre del oro y legado ganadero',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop&q=80',
    date: 'diciembre 9, 2025',
    description: 'Explora la historia de Porvenir, un lugar marcado por la fiebre del oro y la herencia de la actividad ganadera en la Patagonia.',
  },
  {
    slug: 'calbuco-historia-belleza-natural',
    title: 'Calbuco: historia, belleza natural y calidad de vida en la ciudad de las aguas azules',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=600&fit=crop&q=80',
    date: 'octubre 30, 2025',
    description: 'Un recorrido por Calbuco, una ciudad con rica historia, impresionantes paisajes naturales y una alta calidad de vida.',
  },
  {
    slug: 'proceso-adquisicion-inmueble-chile',
    title: 'Proceso de adquisición de un inmueble en Chile',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&q=80',
    date: 'septiembre 29, 2025',
    description: 'Guía completa sobre los pasos y requisitos legales para adquirir una propiedad en Chile, desde la oferta hasta la inscripción.',
  },
];

export default function BlogPage() {
  return (
    <div className="blog-page">
      <div className="container">
        <h1 className="blog-page-title">
          NUESTROS ÚLTIMOS ARTÍCULOS
        </h1>

        <div className="blog-grid">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </div>

        <div className="blog-cta">
          <Button href="/blog/todos" className="blog-button">
            Todos los artículos
          </Button>
        </div>
      </div>

      <style jsx>{`
        .blog-page {
          min-height: 100vh;
          background: var(--color-bg-primary);
          color: var(--color-text-primary);
          padding: calc(var(--space-16) + 90px) 0 var(--space-16);
        }

        .blog-page-title {
          font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
          font-size: 3rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: var(--space-12);
          color: var(--color-text-primary);
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-6);
          margin-bottom: var(--space-12);
        }

        .blog-cta {
          display: flex;
          justify-content: center;
          margin-top: var(--space-8);
        }

        .blog-button {
          background: #dc2626;
          color: white;
          font-weight: 700;
          padding: var(--space-3) var(--space-8);
          border-radius: var(--radius-md);
          transition: background 0.3s ease, transform 0.2s ease;
        }

        .blog-button:hover {
          background: #b91c1c;
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
          .blog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .blog-page {
            padding: calc(var(--space-12) + 90px) 0 var(--space-12);
          }

          .blog-page-title {
            font-size: 2rem;
            margin-bottom: var(--space-8);
          }

          .blog-grid {
            grid-template-columns: 1fr;
            gap: var(--space-4);
            margin-bottom: var(--space-8);
          }
        }
      `}</style>
    </div>
  );
}

