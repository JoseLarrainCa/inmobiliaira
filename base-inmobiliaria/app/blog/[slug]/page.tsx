'use client';

import Link from 'next/link';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params;

  // Función para convertir el slug en un título legible
  const formatSlugToTitle = (slug: string) => {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="blog-post-page">
      <div className="container">
        <h1 className="blog-post-title">
          {formatSlugToTitle(slug)}
        </h1>
        
        <div className="blog-post-content">
          <p className="blog-post-intro">
            Este es el contenido completo del artículo de blog sobre "{formatSlugToTitle(slug)}". 
            Aquí iría el texto completo, imágenes y cualquier otro elemento relevante.
          </p>
          
          <p className="blog-post-placeholder">
            (Contenido de ejemplo. En una implementación real, esto se cargaría dinámicamente desde un CMS o una base de datos).
          </p>
        </div>

        <div className="blog-post-footer">
          <Link href="/blog" className="blog-back-link">
            ← Volver al blog
          </Link>
        </div>
      </div>

      <style jsx>{`
        .blog-post-page {
          min-height: 100vh;
          background: var(--color-bg-primary);
          color: var(--color-text-primary);
          padding: calc(var(--space-16) + 90px) 0 var(--space-16);
        }

        .blog-post-title {
          font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
          font-size: 3rem;
          font-weight: 700;
          color: var(--color-text-primary);
          margin-bottom: var(--space-8);
          line-height: 1.2;
        }

        .blog-post-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .blog-post-intro {
          font-size: 1.25rem;
          line-height: 1.8;
          color: var(--color-text-primary);
          margin-bottom: var(--space-4);
        }

        .blog-post-placeholder {
          font-size: 1rem;
          color: var(--color-text-secondary);
          font-style: italic;
          margin-top: var(--space-4);
        }

        .blog-post-footer {
          margin-top: var(--space-12);
          padding-top: var(--space-8);
          border-top: 1px solid var(--color-border);
        }

        .blog-back-link {
          display: inline-block;
          color: var(--color-secondary);
          font-weight: 600;
          text-decoration: none;
          transition: color 0.3s ease, transform 0.2s ease;
        }

        .blog-back-link:hover {
          color: var(--color-secondary-light);
          transform: translateX(-4px);
        }

        @media (max-width: 768px) {
          .blog-post-page {
            padding: calc(var(--space-12) + 90px) 0 var(--space-12);
          }

          .blog-post-title {
            font-size: 2rem;
            margin-bottom: var(--space-6);
          }

          .blog-post-intro {
            font-size: 1.125rem;
          }
        }
      `}</style>
    </div>
  );
}

