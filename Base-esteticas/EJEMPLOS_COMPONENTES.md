# 🧩 Guía de Componentes - Ejemplos de Uso

Esta guía muestra cómo usar cada componente del sistema con ejemplos prácticos.

---

## 🔘 Button

### Variantes

```tsx
import Button from '@/components/Button';

// Primary (Fondo sólido)
<Button variant="primary" size="lg" href="/contacto">
  Reservar Cita
</Button>

// Secondary (Solo borde)
<Button variant="secondary" size="md" href="/servicios">
  Ver Servicios
</Button>

// Ghost (Solo texto con hover)
<Button variant="ghost" size="sm" href="/nosotros">
  Conocer más
</Button>
```

### Como botón de formulario

```tsx
<Button 
  type="submit" 
  variant="primary" 
  size="lg"
  onClick={() => console.log('Enviado')}
>
  Enviar Mensaje
</Button>
```

---

## 🃏 Card

### Card de Servicio

```tsx
import Card from '@/components/Card';

<Card
  image="https://example.com/image.jpg"
  title="Botox Natural"
  description="Resultados naturales sin parecer congelado"
  href="/servicios/botox"
  imageRatio="portrait"
/>
```

### Card sin link

```tsx
<Card
  image="https://example.com/team.jpg"
  title="Dra. María López"
  description="Dermatóloga certificada con 15 años de experiencia"
  imageRatio="square"
/>
```

---

## 📝 Input

### Input de texto

```tsx
import Input from '@/components/Input';

<Input
  type="text"
  name="nombre"
  label="Nombre Completo"
  placeholder="Ej. María González"
  required
/>
```

### Input de email

```tsx
<Input
  type="email"
  name="email"
  label="Email"
  placeholder="tu@email.com"
  required
/>
```

### Textarea

```tsx
<Input
  type="textarea"
  name="mensaje"
  label="Mensaje"
  placeholder="Cuéntanos sobre tus objetivos..."
  rows={5}
/>
```

### Con estado (controlled)

```tsx
const [email, setEmail] = useState('');

<Input
  type="email"
  name="email"
  label="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
```

---

## 🎭 Hero

```tsx
import Hero from '@/components/sections/Hero';

<Hero
  headline="Redefining Natural Beauty"
  subheadline="Tratamientos de lujo en un ambiente sereno"
  backgroundImage="https://example.com/hero.jpg"
/>

// Con video
<Hero
  headline="Tu Belleza, Nuestra Pasión"
  subheadline="Resultados que hablan por sí mismos"
  backgroundVideo="/videos/hero.mp4"
/>
```

---

## 📖 Intro

### Con imagen

```tsx
import Intro from '@/components/sections/Intro';

<Intro
  eyebrow="BIENVENIDOS"
  headline="Tu Belleza, Nuestra Pasión"
  body="Combinamos ciencia médica con arte para crear resultados que realzan tu belleza única."
  image="https://example.com/doctor.jpg"
  signature="Dra. María López"
/>
```

### Sin imagen (centrado)

```tsx
<Intro
  eyebrow="NUESTRA FILOSOFÍA"
  headline="Belleza Natural, Resultados Reales"
  body="Cada tratamiento es personalizado según tus necesidades únicas."
/>
```

---

## 🗂️ ServicesGrid

```tsx
import ServicesGrid from '@/components/sections/ServicesGrid';

const services = [
  {
    id: '1',
    title: 'Botox',
    description: 'Suaviza líneas de expresión naturalmente',
    image: 'https://example.com/botox.jpg',
    href: '/servicios/botox',
  },
  {
    id: '2',
    title: 'Fillers',
    description: 'Restaura volumen y contorno facial',
    image: 'https://example.com/fillers.jpg',
    href: '/servicios/fillers',
  },
  // ... más servicios
];

<ServicesGrid
  eyebrow="NUESTROS SERVICIOS"
  headline="Tratamientos Diseñados Para Ti"
  services={services}
/>
```

---

## 🔄 AlternatingFeatures

```tsx
import AlternatingFeatures from '@/components/sections/AlternatingFeatures';

const features = [
  {
    id: '1',
    eyebrow: 'TRATAMIENTO DESTACADO',
    title: 'Botox Natural',
    description: 'Resultados que realzan sin exagerar...',
    image: 'https://example.com/feature1.jpg',
    href: '/servicios/botox',
  },
  {
    id: '2',
    eyebrow: 'EXPERIENCIA PREMIUM',
    title: 'HydraFacial MD',
    description: 'El facial más solicitado del mundo...',
    image: 'https://example.com/feature2.jpg',
    href: '/servicios/hydrafacial',
  },
];

<AlternatingFeatures features={features} />
```

---

## 💬 Testimonials

```tsx
import Testimonials from '@/components/sections/Testimonials';

const testimonials = [
  {
    id: '1',
    name: 'María González',
    treatment: 'Botox & Fillers',
    quote: 'La atención es excepcional. Me siento más segura y radiante.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Ana Rodríguez',
    treatment: 'HydraFacial',
    quote: 'Mi piel nunca se había visto tan luminosa.',
    rating: 5,
  },
];

<Testimonials
  eyebrow="TESTIMONIOS"
  headline="Lo Que Dicen Nuestros Clientes"
  testimonials={testimonials}
/>
```

---

## 🖼️ Gallery

```tsx
import Gallery from '@/components/sections/Gallery';

const images = [
  { id: '1', src: 'https://example.com/1.jpg', alt: 'Resultado 1' },
  { id: '2', src: 'https://example.com/2.jpg', alt: 'Resultado 2' },
  { id: '3', src: 'https://example.com/3.jpg', alt: 'Resultado 3' },
  // ... más imágenes
];

<Gallery
  eyebrow="GALERÍA"
  headline="Resultados Que Hablan Por Sí Mismos"
  images={images}
/>
```

---

## 📢 CTABlock

```tsx
import CTABlock from '@/components/sections/CTABlock';

<CTABlock
  headline="¿Lista Para Brillar?"
  subheadline="Agenda tu consulta personalizada hoy"
  buttonText="Reservar Ahora"
  buttonHref="/contacto"
/>

// Versión simple
<CTABlock
  headline="Comienza Tu Transformación"
/>
```

---

## 📄 ServiceTemplate

```tsx
import ServiceTemplate from '@/components/ServiceTemplate';

<ServiceTemplate
  // Hero
  heroImage="https://example.com/service-hero.jpg"
  title="Botox Natural"
  subtitle="Suaviza líneas de expresión con resultados naturales"
  
  // Overview
  overview="El Botox es un neuromodulador que relaja los músculos..."
  forWhom="Ideal para personas entre 25-65 años que buscan..."
  
  // Benefits
  benefits={[
    {
      id: '1',
      title: 'Resultados Naturales',
      description: 'Sin parecer congelado',
      icon: '✨'
    },
    {
      id: '2',
      title: 'Sin Tiempo de Recuperación',
      description: 'Regresa a tus actividades inmediatamente',
      icon: '⏱️'
    },
  ]}
  
  // Process
  processSteps={[
    {
      id: '1',
      step: 1,
      title: 'Consulta',
      description: 'Evaluamos tu anatomía facial'
    },
    {
      id: '2',
      step: 2,
      title: 'Tratamiento',
      description: 'Aplicación precisa y cómoda'
    },
  ]}
  
  // FAQs
  faqs={[
    {
      id: '1',
      question: '¿Duele el procedimiento?',
      answer: 'Molestia mínima. Usamos agujas ultrafinas.'
    },
  ]}
  
  // Pricing (opcional)
  pricing={{
    startingAt: '350',
    note: 'Consulta incluida'
  }}
  
  // CTA
  ctaText="¿Lista para Botox Natural?"
/>
```

---

## 🎨 ScrollReveal

Agrega animaciones elegantes al hacer scroll (estilo Aesthetics Montecito):

```tsx
import ScrollReveal from '@/components/ScrollReveal';

// Fade up (default) - Aparece desde abajo con opacidad
<ScrollReveal animation="fade-up" delay={0} duration={1200}>
  <h2>Este título aparecerá desde abajo</h2>
</ScrollReveal>

// Fade left - Aparece desde la derecha
<ScrollReveal animation="fade-left" delay={100} duration={1200}>
  <p>Este texto viene desde la derecha</p>
</ScrollReveal>

// Fade right - Aparece desde la izquierda
<ScrollReveal animation="fade-right" delay={200} duration={1200}>
  <p>Este texto viene desde la izquierda</p>
</ScrollReveal>

// Scale - Aparece con zoom
<ScrollReveal animation="scale" delay={300} duration={800}>
  <img src="/image.jpg" alt="Imagen" />
</ScrollReveal>

// Solo fade - Sin movimiento
<ScrollReveal animation="fade" delay={400} duration={1000}>
  <Button>Botón que aparece suavemente</Button>
</ScrollReveal>
```

### Props de ScrollReveal

- `animation`: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'fade' | 'scale'
- `delay`: Milisegundos de retraso (default: 0)
- `duration`: Duración de la animación en ms (default: 1000)
- `threshold`: Porcentaje visible para activar (default: 0.1)

---

## 🖼️ ParallaxImage

Crea efecto parallax elegante en imágenes (como Aesthetics Montecito):

```tsx
import ParallaxImage from '@/components/ParallaxImage';

// Parallax suave
<ParallaxImage
  src="https://example.com/image.jpg"
  alt="Descripción"
  speed={0.3}
  className="aspect-[4/3] rounded-sm"
/>

// Parallax más pronunciado
<ParallaxImage
  src="https://example.com/image.jpg"
  alt="Descripción"
  speed={0.5}
  className="aspect-square"
/>
```

### Props de ParallaxImage

- `src`: URL de la imagen
- `alt`: Texto alternativo
- `speed`: Velocidad del parallax (0.1 = lento, 0.5 = rápido) (default: 0.5)
- `className`: Clases CSS adicionales

### Ejemplo Completo: Sección Alternada con Parallax

```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
  {/* Imagen con parallax */}
  <ParallaxImage
    src="/image.jpg"
    alt="Tratamiento"
    speed={0.3}
    className="aspect-[4/3]"
  />
  
  {/* Texto con reveal escalonado */}
  <div>
    <ScrollReveal animation="fade-up" delay={100} duration={1200}>
      <p className="eyebrow">TRATAMIENTO DESTACADO</p>
    </ScrollReveal>
    
    <ScrollReveal animation="fade-up" delay={200} duration={1200}>
      <h2>Botox Natural</h2>
    </ScrollReveal>
    
    <ScrollReveal animation="fade-up" delay={300} duration={1200}>
      <p>Descripción del tratamiento...</p>
    </ScrollReveal>
    
    <ScrollReveal animation="fade-up" delay={400} duration={1200}>
      <Button>Conocer más</Button>
    </ScrollReveal>
  </div>
</div>
```

---

## 📐 Clases Utilitarias Personalizadas

### Eyebrow (Texto pequeño superior)

```tsx
<p className="eyebrow">BIENVENIDOS</p>
```

### Section Padding

```tsx
<section className="section-padding bg-off-white">
  {/* Contenido */}
</section>
```

### Container Custom

```tsx
<div className="container-custom">
  {/* Contenido con márgenes responsivos */}
</div>
```

### Fade Up Animation

```tsx
<div className="fade-up">
  {/* Aparece con animación al cargar */}
</div>
```

---

## 🎨 Colores Personalizados (Tailwind)

Aunque usamos Tailwind v4, estos son los colores disponibles:

```tsx
// Backgrounds
<div className="bg-[#FAF9F7]">Off-white</div>
<div className="bg-[#F2EFE9]">Soft beige</div>

// Text
<p className="text-[#333333]">Charcoal</p>
<p className="text-[#2C2A29]">Deep earth</p>

// Accent (usa variables CSS)
<div style={{ backgroundColor: 'var(--color-accent-primary)' }}>
  Accent primary
</div>
```

---

## 📱 Responsive Helpers

```tsx
// Ocultar en móvil
<div className="hidden md:block">
  Solo visible en tablet y desktop
</div>

// Ocultar en desktop
<div className="block md:hidden">
  Solo visible en móvil
</div>

// Tamaños responsivos
<h1 className="text-3xl md:text-5xl lg:text-7xl">
  Responsive heading
</h1>
```

---

## 🎯 Ejemplo de Página Completa

```tsx
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/sections/Hero';
import Intro from '@/components/sections/Intro';
import ServicesGrid from '@/components/sections/ServicesGrid';
import CTABlock from '@/components/sections/CTABlock';

export default function CustomPage() {
  const services = [/* ... */];
  
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero
          headline="Tu Headline Aquí"
          subheadline="Tu subheadline aquí"
          backgroundImage="/images/hero.jpg"
        />
        
        <Intro
          headline="Sobre Nosotros"
          body="Tu historia aquí..."
        />
        
        <ServicesGrid
          headline="Nuestros Servicios"
          services={services}
        />
        
        <CTABlock
          headline="¿Lista Para Comenzar?"
        />
      </main>
      <Footer />
    </>
  );
}
```

---

## 🎨 Personalización de Estilos

### Extender un componente

```tsx
<Button 
  variant="primary" 
  className="!bg-purple-500 hover:!bg-purple-600"
>
  Botón personalizado
</Button>
```

### Agregar estilos inline

```tsx
<div style={{
  backgroundColor: 'var(--color-accent-primary)',
  padding: '2rem',
  borderRadius: '0.5rem'
}}>
  Contenido personalizado
</div>
```

---

## 📚 Recursos Adicionales

- **Blueprint completo:** `DESIGN_BLUEPRINT.md`
- **Guía rápida:** `GUIA_RAPIDA.md`
- **README técnico:** `README.md`
- **Resumen:** `RESUMEN_PROYECTO.md`

---

**¡Todos los componentes están listos para usar! 🎉**

