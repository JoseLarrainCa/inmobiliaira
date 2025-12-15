import React from 'react';
import Button from '../Button';
import ScrollReveal from '../ScrollReveal';
import ParallaxImage from '../ParallaxImage';

interface Feature {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

interface AlternatingFeaturesProps {
  features: Feature[];
}

const AlternatingFeatures: React.FC<AlternatingFeaturesProps> = ({ features }) => {
  return (
    <section className="section-padding bg-off-white">
      <div className="container-custom space-y-24 lg:space-y-32">
        {features.map((feature, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <div
              key={feature.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                isEven ? '' : 'lg:grid-flow-dense'
              }`}
            >
              {/* Image con Parallax */}
              <div className={`${isEven ? '' : 'lg:col-start-2'}`}>
                <ParallaxImage
                  src={feature.image}
                  alt={feature.title}
                  speed={0.3}
                  className="aspect-[4/3] rounded-sm"
                />
              </div>
              
              {/* Content con Scroll Reveal */}
              <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
                <ScrollReveal animation="fade-up" delay={100} duration={1200}>
                  <p className="eyebrow mb-4">{feature.eyebrow}</p>
                </ScrollReveal>
                
                <ScrollReveal animation="fade-up" delay={200} duration={1200}>
                  <h2 className="font-heading text-charcoal mb-6">{feature.title}</h2>
                </ScrollReveal>
                
                <ScrollReveal animation="fade-up" delay={300} duration={1200}>
                  <p className="text-charcoal/70 text-lg leading-relaxed mb-8">
                    {feature.description}
                  </p>
                </ScrollReveal>
                
                <ScrollReveal animation="fade-up" delay={400} duration={1200}>
                  <Button variant="secondary" href={feature.href}>
                    Conocer más
                  </Button>
                </ScrollReveal>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AlternatingFeatures;

