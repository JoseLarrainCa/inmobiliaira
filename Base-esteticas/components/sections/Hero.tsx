import React from 'react';
import Button from '../Button';

interface HeroProps {
  headline: string;
  subheadline: string;
  backgroundImage?: string;
  backgroundVideo?: string;
}

const Hero: React.FC<HeroProps> = ({
  headline,
  subheadline,
  backgroundImage = '/images/hero-bg.jpg',
  backgroundVideo,
}) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      {backgroundVideo ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center parallax"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-charcoal/10" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-heading text-white mb-6 fade-up">
          {headline}
        </h1>
        <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto fade-up" style={{ animationDelay: '0.2s' }}>
          {subheadline}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="primary" size="lg" href="/contacto">
            Reservar Consulta
          </Button>
          <Button variant="secondary" size="lg" href="#servicios">
            Ver Tratamientos
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;



