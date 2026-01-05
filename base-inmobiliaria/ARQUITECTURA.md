# Arquitectura del Proyecto - Inmobiliaria FTM

## Resumen de Cambios Implementados

Este documento describe la nueva arquitectura del proyecto después de la refactorización completa para optimización, modularidad y facilidad de iteración con futuros clientes.

---

## 1. Configuración Centralizada

### `lib/site-config.ts`
**Propósito**: Punto único de configuración para toda la información de la empresa.

**Contenido**:
- Datos de la empresa (nombre, eslogan, descripción, servicios)
- Información de contacto (teléfonos, email, dirección)
- Configuración SEO (título, descripción, keywords)
- Proyectos activos y vendidos
- Enlaces a videos y mapas

**Cómo usar**:
```typescript
import { SITE_CONFIG } from '@/lib/site-config';

// Acceder a datos
const empresaNombre = SITE_CONFIG.empresa.nombre;
const telefono = SITE_CONFIG.contacto.telefono_movil;
```

**Para cambiar información de la empresa**: Edita `informacion-ftm.json` y los cambios se reflejarán automáticamente en todo el sitio.

### `lib/constants.ts`
**Propósito**: Constantes de UI y contenido que se repiten en la aplicación.

**Contenido**:
- `TESTIMONIALS`: Testimonios de clientes
- `METRICS`: Métricas de la empresa (ventas, propiedades, años, clientes)
- `SERVICES`: Servicios principales
- `NAV_LINKS`: Enlaces de navegación

**Cómo usar**:
```typescript
import { TESTIMONIALS, METRICS, SERVICES, NAV_LINKS } from '@/lib/constants';

// Usar en componentes
{TESTIMONIALS.map(testimonial => ...)}
```

---

## 2. Optimización SEO

### Server Components y Metadata
El proyecto ahora usa **Server Components** de Next.js para mejor SEO:

#### `app/layout.tsx` (Server Component)
- Exporta `metadata` estática para SEO
- Incluye Open Graph y Twitter Cards
- No tiene `'use client'` para permitir renderizado en servidor

#### `app/providers.tsx` (Client Component)
- Maneja la lógica de navegación que requiere hooks del cliente
- Envuelve el contenido con Navbar y Footer

#### `app/propiedades/[slug]/page.tsx`
- Implementa `generateMetadata()` para metadata dinámica por propiedad
- Cada propiedad tiene su propio título, descripción e imagen para SEO

**Beneficios**:
- Mejor indexación en motores de búsqueda
- Metadata dinámica por página
- Open Graph para compartir en redes sociales
- Twitter Cards automáticas

---

## 3. Componentes Modulares

### Estructura de Componentes Home

```
components/
  home/
    ├── HeroSection.tsx           # Video de fondo y CTA principal
    ├── FeaturedProperties.tsx    # Grid de propiedades destacadas
    ├── TestimonialsCarousel.tsx  # Carrusel de testimonios
    ├── ServicesSection.tsx       # Sección parallax de servicios
    ├── MetricsSection.tsx        # Métricas animadas
    └── ContactSection.tsx        # Calendly + formulario
```

### `app/page.tsx` Simplificado

Antes: **958 líneas** con todo el código mezclado

Ahora: **27 líneas** - composición limpia de componentes:

```typescript
export default function Home() {
  const featuredProperties = getAllProperties()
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
```

**Beneficios**:
- Fácil de entender la estructura de la página
- Componentes reutilizables
- Fácil agregar, quitar o reordenar secciones
- Cada componente es autocontenido con sus estilos

---

## 4. Integración Tailwind + Variables CSS

### `tailwind.config.ts` Sincronizado

Todas las variables CSS de `globals.css` están ahora disponibles como clases de Tailwind:

```typescript
// Antes
<div style={{ color: 'var(--color-primary)' }}>

// Ahora
<div className="text-primary">
```

**Variables disponibles**:
- Colores: `bg-primary`, `text-secondary`, `border-primary-light`
- Espaciado: `p-4`, `m-8`, `gap-12` (usa las variables CSS)
- Fuentes: `font-heading`, `font-body`
- Bordes: `rounded-md`, `rounded-lg`
- Sombras: `shadow-md`, `shadow-lg`

**Ventaja**: Cambiar colores o espaciado en `globals.css` actualiza automáticamente todo el sitio.

---

## 5. Uso de Configuración en Componentes

### Footer.tsx
```typescript
import { SITE_CONFIG } from '@/lib/site-config';

// Antes: hardcodeado
<h3>FTM</h3>
<p>FTM es una empresa dedicada...</p>
<a href="tel:+56976482858">+(56 9) 7648 2858</a>

// Ahora: dinámico
<h3>{SITE_CONFIG.empresa.nombre}</h3>
<p>{SITE_CONFIG.empresa.descripcion}</p>
<a href={`tel:${SITE_CONFIG.contacto.telefono_movil}`}>
  {SITE_CONFIG.contacto.telefono_movil}
</a>
```

### AboutUsSection.tsx
```typescript
// Usa SITE_CONFIG para todos los textos
<p>{SITE_CONFIG.empresa.descripcion}</p>
<p>Servicios: {SITE_CONFIG.empresa.servicios.join(', ')}</p>
<p>"{SITE_CONFIG.empresa.filosofia}"</p>
```

### Navbar.tsx
```typescript
import { NAV_LINKS } from '@/lib/constants';

// Antes: array hardcodeado
const navLinks = [
  { href: '/propiedades', label: 'Propiedades', ... },
  // ...
];

// Ahora: importado desde constantes
const navLinks = NAV_LINKS;
```

---

## 6. Cómo Iterar para Nuevos Clientes

### Paso 1: Actualizar Información de la Empresa
Edita `informacion-ftm.json`:
```json
{
  "empresa": {
    "nombre": "Nueva Inmobiliaria",
    "eslogan": "Tu nuevo eslogan",
    "descripcion": "Nueva descripción...",
    // ...
  }
}
```

### Paso 2: Cambiar Colores y Estilos
Edita `app/globals.css`:
```css
:root {
  --color-primary: #nuevo-color;
  --color-secondary: #otro-color;
  // ...
}
```

### Paso 3: Actualizar Testimonios y Métricas
Edita `lib/constants.ts`:
```typescript
export const TESTIMONIALS = [
  { text: "Nuevo testimonio...", author: "Nuevo Cliente", ... },
];

export const METRICS = {
  sales: 50,  // Nuevos valores
  properties: 500,
  // ...
};
```

### Paso 4: Personalizar Componentes (Opcional)
Si necesitas cambios específicos de UI:
- Edita componentes individuales en `components/home/`
- Los estilos están en `<style jsx>` dentro de cada componente
- Fácil de encontrar y modificar

---

## 7. Estructura de Archivos

```
base-inmobiliaria/
├── app/
│   ├── layout.tsx              # Server Component con metadata SEO
│   ├── providers.tsx           # Client Component para navegación
│   ├── page.tsx                # Home simplificado (27 líneas)
│   ├── globals.css             # Variables CSS centralizadas
│   └── propiedades/
│       └── [slug]/
│           └── page.tsx        # Metadata dinámica por propiedad
├── components/
│   ├── home/                   # Componentes modulares de la home
│   │   ├── HeroSection.tsx
│   │   ├── FeaturedProperties.tsx
│   │   ├── TestimonialsCarousel.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── MetricsSection.tsx
│   │   └── ContactSection.tsx
│   ├── Navbar.tsx              # Usa SITE_CONFIG y NAV_LINKS
│   ├── Footer.tsx              # Usa SITE_CONFIG
│   └── AboutUsSection.tsx      # Usa SITE_CONFIG
├── lib/
│   ├── site-config.ts          # Configuración centralizada
│   └── constants.ts            # Constantes de UI
├── informacion-ftm.json        # Fuente de verdad para datos
└── tailwind.config.ts          # Sincronizado con variables CSS
```

---

## 8. Checklist para Nuevos Clientes

- [ ] Actualizar `informacion-ftm.json` con datos del cliente
- [ ] Cambiar colores en `app/globals.css` (variables CSS)
- [ ] Actualizar testimonios en `lib/constants.ts`
- [ ] Actualizar métricas en `lib/constants.ts`
- [ ] Cambiar video de hero en `public/videos/`
- [ ] Actualizar imágenes de propiedades en `data/properties.ts`
- [ ] Revisar y ajustar servicios en `lib/constants.ts`
- [ ] Verificar enlaces de redes sociales en `Footer.tsx`
- [ ] Probar SEO con herramientas (Google Search Console, Open Graph)

---

## 9. Beneficios de la Nueva Arquitectura

| Aspecto | Antes | Ahora |
|---------|-------|-------|
| **Configuración** | Hardcodeada en múltiples archivos | Centralizada en 1 archivo JSON |
| **SEO** | Bloqueado por 'use client' | Optimizado con Server Components |
| **Componentes** | Monolíticos (958 líneas) | Modulares (27 líneas en home) |
| **Estilos** | Inconsistentes | Tailwind + Variables CSS sincronizadas |
| **Iteración** | Difícil, buscar en todo el código | Fácil, editar archivos específicos |
| **Mantenibilidad** | Baja | Alta |
| **Reusabilidad** | Baja | Alta |

---

## 10. Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Verificar tipos TypeScript
npx tsc --noEmit

# Linter
npm run lint
```

---

## Soporte

Para preguntas sobre la arquitectura o cómo hacer cambios específicos, consulta este documento o revisa los comentarios en el código.

