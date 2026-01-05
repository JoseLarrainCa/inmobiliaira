import { getAllProperties } from '@/lib/properties';
import HeroSection from '@/components/home/HeroSection';
import FeaturedProperties from '@/components/home/FeaturedProperties';
import AboutUsSection from '@/components/AboutUsSection';
import TestimonialsCarousel from '@/components/home/TestimonialsCarousel';
import ServicesSection from '@/components/home/ServicesSection';
import MetricsSection from '@/components/home/MetricsSection';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  // Obtener propiedades destacadas (primeras 6)
  const allProperties = getAllProperties();
  const featuredProperties = allProperties
    .filter((p) => p.badge === 'destacado' || p.badge === 'nuevo' || p.badge === 'exclusivo')
    .slice(0, 6);

  return (
    <div className="home-page">
      <HeroSection />
      <FeaturedProperties properties={featuredProperties} />
      <AboutUsSection />
      <TestimonialsCarousel />
      <ServicesSection />
      <MetricsSection />
      <ContactSection />
    </div>
  );
}
