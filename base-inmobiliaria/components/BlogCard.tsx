'use client';

import Link from 'next/link';
import Image from 'next/image';

interface BlogCardProps {
  slug: string;
  title: string;
  image: string;
  date: string; // Formato "diciembre 11, 2025"
  description: string;
}

export default function BlogCard({ slug, title, image, date, description }: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="blog-card">
      <div className="blog-card-wrapper">
        <div className="blog-card-image">
          <Image
            src={image}
            alt={title}
            width={400}
            height={300}
            className="blog-image"
          />
        </div>
        <div className="blog-card-content">
          <h3 className="blog-card-title">{title}</h3>
          <div className="blog-card-date">
            <svg className="blog-date-icon" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
            </svg>
            <span>{date}</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .blog-card {
          display: block;
          text-decoration: none;
          color: inherit;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }

        .blog-card:hover {
          transform: translateY(-8px);
        }

        .blog-card-wrapper {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: box-shadow 0.3s ease;
        }

        .blog-card:hover .blog-card-wrapper {
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
        }

        .blog-card-image {
          position: relative;
          width: 100%;
          aspect-ratio: 16/10;
          overflow: hidden;
          background: var(--color-bg-secondary);
        }

        .blog-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .blog-card:hover .blog-image {
          transform: scale(1.05);
        }

        .blog-card-content {
          padding: var(--space-4);
          background: white;
        }

        .blog-card-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: var(--space-3);
          line-height: 1.4;
          transition: color 0.3s ease;
        }

        .blog-card:hover .blog-card-title {
          color: var(--color-primary);
        }

        .blog-card-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-text-secondary);
          font-size: 0.875rem;
        }

        .blog-date-icon {
          width: 1rem;
          height: 1rem;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .blog-card-title {
            font-size: 1rem;
          }

          .blog-card-content {
            padding: var(--space-3);
          }
        }
      `}</style>
    </Link>
  );
}

