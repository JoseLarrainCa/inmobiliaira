import React from 'react';
import Button from '../Button';

interface CTABlockProps {
  headline: string;
  subheadline?: string;
  buttonText?: string;
  buttonHref?: string;
}

const CTABlock: React.FC<CTABlockProps> = ({
  headline,
  subheadline,
  buttonText = 'Reservar Ahora',
  buttonHref = '/contacto',
}) => {
  return (
    <section className="section-padding bg-accent-primary">
      <div className="container-custom text-center">
        <h2 className="font-heading text-white mb-6 max-w-3xl mx-auto">
          {headline}
        </h2>
        {subheadline && (
          <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            {subheadline}
          </p>
        )}
        <Button
          variant="secondary"
          size="lg"
          href={buttonHref}
          className="!border-white !text-white hover:!bg-white hover:!text-accent-primary"
        >
          {buttonText}
        </Button>
      </div>
    </section>
  );
};

export default CTABlock;



