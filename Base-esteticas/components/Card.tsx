import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface CardProps {
  image: string;
  title: string;
  description?: string;
  href?: string;
  imageRatio?: 'square' | 'portrait' | 'landscape';
  className?: string;
}

const Card: React.FC<CardProps> = ({
  image,
  title,
  description,
  href,
  imageRatio = 'portrait',
  className = '',
}) => {
  const ratioClasses = {
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[3/2]',
  };
  
  const content = (
    <div className={`group cursor-pointer ${className}`}>
      <div className={`relative ${ratioClasses[imageRatio]} overflow-hidden mb-6`}>
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-800 ease-out group-hover:scale-105"
        />
      </div>
      <div className="px-4">
        <h3 className="font-heading text-2xl md:text-3xl mb-2 text-charcoal">
          {title}
        </h3>
        {description && (
          <p className="text-charcoal/70 text-sm md:text-base mb-4">
            {description}
          </p>
        )}
        {href && (
          <span className="text-accent-primary text-sm uppercase tracking-wide hover:underline">
            Conocer más →
          </span>
        )}
      </div>
    </div>
  );
  
  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  
  return content;
};

export default Card;



