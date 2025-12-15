'use client';

import React, { useState } from 'react';
import ScrollReveal from '../ScrollReveal';

interface Testimonial {
  id: string;
  name: string;
  treatment: string;
  quote: string;
  rating: number;
}

interface TestimonialsProps {
  eyebrow?: string;
  headline: string;
  testimonials: Testimonial[];
}

const Testimonials: React.FC<TestimonialsProps> = ({
  eyebrow = 'TESTIMONIOS',
  headline,
  testimonials,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };
  
  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  
  const current = testimonials[currentIndex];
  
  return (
    <section className="section-padding bg-soft-beige">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal animation="fade-up" duration={1000}>
            <p className="eyebrow mb-4">{eyebrow}</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100} duration={1000}>
            <h2 className="font-heading text-charcoal max-w-3xl mx-auto">{headline}</h2>
          </ScrollReveal>
        </div>
        
        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center px-6 md:px-12">
            {/* Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < current.rating ? 'text-accent-primary' : 'text-charcoal/20'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            {/* Quote */}
            <blockquote className="text-xl md:text-2xl font-heading text-charcoal mb-8 leading-relaxed">
              "{current.quote}"
            </blockquote>
            
            {/* Author */}
            <div>
              <p className="font-body font-medium text-charcoal">{current.name}</p>
              <p className="text-sm text-charcoal/60">{current.treatment}</p>
            </div>
          </div>
          
          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-charcoal/20 flex items-center justify-center hover:border-accent-primary hover:text-accent-primary transition-colors"
              aria-label="Anterior testimonio"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-accent-primary w-8' : 'bg-charcoal/20'
                  }`}
                  aria-label={`Ir a testimonio ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-charcoal/20 flex items-center justify-center hover:border-accent-primary hover:text-accent-primary transition-colors"
              aria-label="Siguiente testimonio"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

