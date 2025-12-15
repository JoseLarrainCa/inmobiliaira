import React from 'react';
import ScrollReveal from '../ScrollReveal';
import ParallaxImage from '../ParallaxImage';

interface IntroProps {
  eyebrow?: string;
  headline: string;
  body: string;
  image?: string;
  signature?: string;
}

const Intro: React.FC<IntroProps> = ({
  eyebrow = 'BIENVENIDOS',
  headline,
  body,
  image,
  signature,
}) => {
  return (
    <section id="nosotros" className="section-padding bg-off-white">
      <div className="container-custom">
        {image ? (
          // Layout 50/50 con imagen y parallax
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ParallaxImage
              src={image}
              alt="Intro"
              speed={0.3}
              className="aspect-[3/4] lg:aspect-square rounded-sm"
            />
            
            <div>
              <ScrollReveal animation="fade-up" delay={100} duration={1200}>
                <p className="eyebrow mb-4">{eyebrow}</p>
              </ScrollReveal>
              
              <ScrollReveal animation="fade-up" delay={200} duration={1200}>
                <h2 className="font-heading text-charcoal mb-6">{headline}</h2>
              </ScrollReveal>
              
              <ScrollReveal animation="fade-up" delay={300} duration={1200}>
                <div className="prose prose-lg max-w-none">
                  <p className="text-charcoal/70 leading-relaxed">{body}</p>
                </div>
              </ScrollReveal>
              
              {signature && (
                <ScrollReveal animation="fade-up" delay={400} duration={1200}>
                  <div className="mt-8">
                    <p className="font-script text-3xl text-accent-primary">{signature}</p>
                  </div>
                </ScrollReveal>
              )}
            </div>
          </div>
        ) : (
          // Layout centrado sin imagen
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal animation="fade-up" delay={0} duration={1200}>
              <p className="eyebrow mb-4">{eyebrow}</p>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-up" delay={100} duration={1200}>
              <h2 className="font-heading text-charcoal mb-6">{headline}</h2>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-up" delay={200} duration={1200}>
              <div className="prose prose-lg max-w-none mx-auto">
                <p className="text-charcoal/70 leading-relaxed text-lg">{body}</p>
              </div>
            </ScrollReveal>
            
            {signature && (
              <ScrollReveal animation="fade-up" delay={300} duration={1200}>
                <div className="mt-8">
                  <p className="font-script text-4xl text-accent-primary">{signature}</p>
                </div>
              </ScrollReveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Intro;

