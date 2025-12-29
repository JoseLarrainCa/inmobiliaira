# PLANTILLA MAESTRA: SITIO INMOBILIARIO CHILE
## Sistema de Context Engineering para Real Estate Web Premium

---

**Versión:** 1.0  
**Mercado:** Chile - General Buyers  
**Inspiración:** Hux Realty Group, Kumara Wilcoxon, Chris Cortazzo, Calcagno & Hamilton  
**Objetivo:** Plantilla reutilizable, escalable, SEO-first para inmobiliarias de alto rendimiento

---

## 📋 ÍNDICE

1. [Principios Rectores](#principios-rectores)
2. [Arquitectura del Sitio](#arquitectura-del-sitio)
3. [Sistema de Diseño](#sistema-de-diseño)
4. [Estructura por Páginas](#estructura-por-páginas)
5. [Componentes Reutilizables](#componentes-reutilizables)
6. [Estrategia SEO](#estrategia-seo)
7. [Performance y UX](#performance-y-ux)
8. [Variables del Sistema](#variables-del-sistema)

---

## PRINCIPIOS RECTORES

### 1. SEO-First Architecture
- Estructura semántica antes que estética
- URLs limpias e indexables
- Schema markup en todas las páginas críticas
- Blog como pilar de contenido orgánico

### 2. Contenido Escaneable
- Máximo 2 líneas por párrafo en Hero
- Títulos grandes, texto mínimo
- Jerarquía visual clara (F-pattern)
- Espacios en blanco generosos

### 3. Confianza Inmediata
- Prueba social visible en primera pantalla
- Métricas reales y verificables
- Testimonios con fotos reales
- Certificaciones y affiliations

### 4. Experiencia Visual Premium pero Sobria
- Fotos grandes, alta calidad
- Colores neutros, 1 acento máximo
- Tipografía editorial
- Animaciones sutiles, nunca invasivas

### 5. Velocidad, Claridad y Conversión
- Core Web Vitals optimizados
- CTA visible en cada sección
- Formularios minimalistas
- Lazy loading inteligente

### 6. Diseño Modular por Secciones
- Cada sección es independiente
- Reutilizable en diferentes contextos
- Variables editables por sección
- Grid system consistente

### 7. Mobile-First, Desktop Premium
- Touch-friendly en mobile
- Experiencia expandida en desktop
- Breakpoints estratégicos
- Performance idéntico en ambos

---

## ARQUITECTURA DEL SITIO

### Estructura de Páginas (11 páginas base)

```
/
├── index (Home)
├── /propiedades (Marketplace)
│   ├── /propiedades/[slug] (Propiedad Individual)
│   └── /propiedades/buscar?filters
├── /comunidades
│   └── /comunidades/[zona]
├── /comprar
├── /vender
├── /sobre-nosotros
├── /testimonios
├── /blog
│   └── /blog/[slug]
├── /contacto
└── /footer (componente global)
```

### Navegación Principal

**Desktop:**
- Logo (izquierda)
- Links principales (centro)
- CTA destacado (derecha)

**Mobile:**
- Hamburger menu
- Logo centrado
- CTA flotante

**Links principales:**
1. Propiedades
2. Comunidades
3. Comprar
4. Vender
5. Blog
6. Contacto

---

## SISTEMA DE DISEÑO

### Paleta de Colores (Variables CSS)

```css
:root {
  /* Colores Primarios */
  --color-primary: #1a3c34;        /* Verde profundo / Azul petróleo */
  --color-primary-light: #2d5a4d;
  --color-primary-dark: #0f2620;
  
  /* Colores Secundarios */
  --color-secondary: #d4b896;      /* Dorado suave / Arena */
  --color-secondary-light: #e5d4b8;
  --color-secondary-dark: #b89968;
  
  /* Backgrounds */
  --color-bg-primary: #fafaf9;     /* Blanco roto */
  --color-bg-secondary: #f5f5f4;   /* Gris muy claro */
  --color-bg-dark: #1c1917;
  
  /* Texto */
  --color-text-primary: #292524;   /* Gris oscuro casi negro */
  --color-text-secondary: #78716c; /* Gris medio */
  --color-text-tertiary: #a8a29e;  /* Gris claro */
  --color-text-inverse: #fafaf9;
  
  /* Acento (CTA) */
  --color-accent: #1a3c34;         /* Igual a primary o contraste fuerte */
  --color-accent-hover: #0f2620;
  
  /* Estados */
  --color-success: #16a34a;
  --color-error: #dc2626;
  --color-warning: #ea580c;
  
  /* Borders */
  --color-border: #e7e5e4;
  --color-border-hover: #d6d3d1;
}
```

**Reglas de Uso:**
- Fondo principal: `--color-bg-primary` (debe "desaparecer")
- CTA primario: `--color-primary` con texto blanco
- CTA secundario: outline con `--color-primary`
- Hover siempre sutil: 10-15% darker
- Nunca usar más de 2 colores en una misma sección

---

### Tipografía

#### Fuentes Recomendadas

**Heading (Títulos):**
- Serif elegante: `Playfair Display`, `Cormorant Garamond`, `Lora`
- Sensación: Editorial, confianza, premium

**Body (Cuerpo):**
- Sans-serif moderna: `Inter`, `DM Sans`, `Plus Jakarta Sans`
- Sensación: Claridad, lectura fácil

```css
:root {
  /* Familias */
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', -apple-system, system-ui, sans-serif;
  
  /* Tamaños Desktop */
  --font-size-hero: 4.5rem;      /* 72px */
  --font-size-h1: 3.75rem;       /* 60px */
  --font-size-h2: 3rem;          /* 48px */
  --font-size-h3: 2.25rem;       /* 36px */
  --font-size-h4: 1.875rem;      /* 30px */
  --font-size-body-lg: 1.25rem;  /* 20px */
  --font-size-body: 1rem;        /* 16px */
  --font-size-body-sm: 0.875rem; /* 14px */
  --font-size-caption: 0.75rem;  /* 12px */
  
  /* Tamaños Mobile (se ajustan con media queries) */
  --font-size-hero-mobile: 2.5rem;
  --font-size-h1-mobile: 2rem;
  --font-size-h2-mobile: 1.75rem;
  
  /* Line Heights */
  --line-height-tight: 1.2;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
  
  /* Font Weights */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

**Reglas Tipográficas:**
- Títulos: siempre font-heading, weight 600-700
- Cuerpo: font-body, weight 400
- Line-height generoso: mínimo 1.5
- Máximo 65-75 caracteres por línea
- Jerarquía clara: nunca saltar de H1 a H3

---

### Espaciado y Grid

```css
:root {
  /* Spacing Scale (8px base) */
  --space-1: 0.5rem;   /* 8px */
  --space-2: 1rem;     /* 16px */
  --space-3: 1.5rem;   /* 24px */
  --space-4: 2rem;     /* 32px */
  --space-6: 3rem;     /* 48px */
  --space-8: 4rem;     /* 64px */
  --space-12: 6rem;    /* 96px */
  --space-16: 8rem;    /* 128px */
  --space-24: 12rem;   /* 192px */
  
  /* Container */
  --container-max-width: 1440px;
  --container-padding: var(--space-6);
  --container-padding-mobile: var(--space-4);
  
  /* Grid */
  --grid-columns: 12;
  --grid-gap: var(--space-6);
  --grid-gap-mobile: var(--space-4);
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
}
```

---

### Componentes Base

#### Botones

**Primario:**
```css
.btn-primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-semibold);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

**Secundario:**
```css
.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  /* resto igual */
}
```

**Tamaños:**
- Small: padding 0.75rem 1.5rem
- Medium (default): padding 1rem 2rem
- Large: padding 1.5rem 3rem

---

#### Cards de Propiedad

**Estructura:**
```
[Imagen Full-Width]
[Badge: "Venta" / "Arriendo"]
[Precio destacado]
[Dirección]
[Specs: dorm | baños | m²]
[CTA: "Ver detalles"]
```

**Estilos:**
- Fondo blanco
- Border sutil
- Hover: elevación + border accent
- Transición: 0.3s ease
- Aspect ratio imagen: 4:3

---

## ESTRUCTURA POR PÁGINAS

---

## 🏠 HOME (/)

### Objetivo
Primera impresión memorable, establecer autoridad, generar 2 conversiones: ver propiedades o contactar asesor.

---

### 1. HERO SECTION

**Visual:**
- Video background (8-12s loop, muted) O imagen full-width
- Overlay: gradiente oscuro (rgba(0,0,0,0.3) a rgba(0,0,0,0.5))
- Contenido: centrado o left-aligned

**SEO:**
```html
<h1>{{hero_title}}</h1>
<!-- Ejemplo: "Encuentra tu próxima propiedad en Santiago" -->
<!-- Ejemplo: "Casas y departamentos en las mejores zonas de Chile" -->
```

**Contenido:**
- H1: Máximo 8 palabras, propuesta de valor clara
- Subtítulo: Máximo 2 líneas, beneficio específico
- CTA Primario: "Ver Propiedades"
- CTA Secundario: "Hablar con un Asesor"

**Variables:**
```yaml
hero_title: "{{company_name}} - Tu hogar ideal en {{city}}"
hero_subtitle: "Más de {{years}} años conectando familias con propiedades excepcionales"
hero_media_type: "video" | "image"
hero_media_url: "{{media_url}}"
cta_primary_text: "Ver Propiedades"
cta_primary_url: "/propiedades"
cta_secondary_text: "Hablar con un Asesor"
cta_secondary_url: "/contacto"
```

**Dimensiones:**
- Desktop: 100vh mínimo
- Mobile: 80vh

---

### 2. PROPIEDADES DESTACADAS

**Objetivo:** Mostrar inventario premium, generar clicks a detalle.

**Título:**
```html
<h2>Propiedades Destacadas</h2>
```

**Layout:**
- Grid: 3 columnas desktop, 1 columna mobile
- Máximo 6 propiedades
- Cards grandes con hover effect

**Card Structure:**
```
[Imagen 4:3]
[Badge: Nuevo / Exclusivo]
[Precio: $XXX.XXX.XXX]
[Título: Tipo + Ubicación]
[Specs: 3d | 2b | 120m²]
[CTA: Ver Detalles →]
```

**Variables:**
```yaml
featured_properties_title: "Propiedades Destacadas"
featured_properties_limit: 6
featured_properties_order: "price_desc" | "date_desc" | "manual"
```

**Filtro de Selección:**
- Precio > $X
- Destacado = true
- Orden: manual o por fecha

---

### 3. BUSCADOR RÁPIDO (OPCIONAL)

**Ubicación:** Después del hero o como overlay sobre hero

**Campos:**
1. Tipo de operación: Comprar / Arrendar
2. Tipo de propiedad: Casa / Departamento / Terreno
3. Ubicación: Comuna o zona
4. Rango de precio

**CTA:** "Buscar Propiedades"

**UX:**
- Fondo blanco semitransparente o sólido
- Campos grandes, touch-friendly
- Auto-complete en ubicación
- Validación en tiempo real

---

### 4. COMUNIDADES / ZONAS

**Objetivo:** SEO por zona geográfica, exploración intuitiva.

**Título:**
```html
<h2>Explora por Comunidad</h2>
```

**Layout:**
- Grid: 3 columnas desktop, 2 columnas mobile
- Imágenes aéreas o icónicas de cada zona
- Hover: oscurecer + mostrar nombre grande

**Card:**
```
[Imagen full de zona]
[Overlay al hover]
[Nombre de la zona]
[Cantidad de propiedades]
[CTA: "Ver Propiedades →"]
```

**Zonas sugeridas para Chile:**
- Las Condes
- Vitacura
- Providencia
- La Reina
- Ñuñoa
- Lo Barnechea

**Variables:**
```yaml
communities_title: "Explora por Comunidad"
communities_list:
  - name: "{{zone_name}}"
    image: "{{zone_image}}"
    slug: "{{zone_slug}}"
    property_count: {{count}}
```

**SEO:**
- Cada zona tiene su propia landing: `/comunidades/{{slug}}`
- Meta title: "Propiedades en {{zone_name}} | {{company}}"

---

### 5. COMPRADORES Y VENDEDORES (DUAL SECTION)

**Objetivo:** Separar flujos, ofrecer recursos específicos.

**Layout:** 2 columnas iguales

#### COLUMNA 1: COMPRADORES

**Título:**
```html
<h3>¿Buscas Comprar?</h3>
```

**Contenido:**
- Íconos + beneficios (3-4 bullets)
  - "Asesoría personalizada sin costo"
  - "Acceso a propiedades exclusivas"
  - "Financiamiento facilitado"
  - "Acompañamiento en todo el proceso"

**CTA:** "Comenzar Búsqueda"

#### COLUMNA 2: VENDEDORES

**Título:**
```html
<h3>¿Quieres Vender?</h3>
```

**Contenido:**
- Íconos + beneficios (3-4 bullets)
  - "Tasación gratuita de tu propiedad"
  - "Marketing profesional"
  - "Red de compradores calificados"
  - "Venta rápida y segura"

**CTA:** "Tasar mi Propiedad"

**Variables:**
```yaml
buyers_title: "¿Buscas Comprar?"
buyers_benefits: ["{{benefit_1}}", "{{benefit_2}}", ...]
buyers_cta_text: "Comenzar Búsqueda"
buyers_cta_url: "/comprar"

sellers_title: "¿Quieres Vender?"
sellers_benefits: ["{{benefit_1}}", "{{benefit_2}}", ...]
sellers_cta_text: "Tasar mi Propiedad"
sellers_cta_url: "/vender"
```

---

### 6. PRUEBA SOCIAL / MÉTRICAS

**Objetivo:** Credibilidad inmediata, reducir fricción.

**Título:**
```html
<h2>Resultados que Hablan por Sí Solos</h2>
```

**Layout:** 4 columnas (desktop), 2 columnas (mobile)

**Métricas sugeridas:**
1. **${{total_sales}}** - En ventas totales
2. **{{properties_sold}}+** - Propiedades vendidas
3. **{{years}}+** - Años en el mercado
4. **{{happy_clients}}** - Clientes satisfechos

**Adicional:**
- Logos de medios (si existe cobertura)
- Certificaciones (Cámara Chilena de la Construcción, etc.)
- Awards

**Variables:**
```yaml
metrics_title: "Resultados que Hablan por Sí Solos"
metrics:
  - value: "{{value}}"
    label: "{{label}}"
    icon: "{{icon}}"
```

---

### 7. TESTIMONIO DESTACADO

**Layout:** 
- Imagen del cliente (izquierda o derecha, 40% ancho)
- Quote grande (60% ancho)

**Contenido:**
```html
<blockquote>
  <p>"{{testimonial_text}}"</p>
  <cite>
    <strong>{{client_name}}</strong>
    <span>{{client_role}}</span>
  </cite>
</blockquote>
```

**Ejemplo:**
> "Encontramos nuestra casa soñada en solo 3 semanas. El equipo nos acompañó en cada paso con profesionalismo y calidez."
> 
> **— María González**  
> *Compradora, Las Condes*

**Variables:**
```yaml
featured_testimonial:
  text: "{{testimonial_text}}"
  author_name: "{{name}}"
  author_role: "{{role}}"
  author_image: "{{image_url}}"
```

---

### 8. BLOG DESTACADO

**Objetivo:** SEO, educar, establecer autoridad.

**Título:**
```html
<h2>Últimas Noticias y Consejos</h2>
```

**Layout:** Grid 3 columnas

**Card:**
```
[Imagen 16:9]
[Categoría]
[Título del artículo]
[Excerpt: 2 líneas máximo]
[CTA: "Leer más →"]
```

**Categorías sugeridas:**
- Mercado Inmobiliario
- Consejos de Compra
- Guías de Barrios
- Tendencias de Diseño
- Financiamiento

**Variables:**
```yaml
blog_section_title: "Últimas Noticias y Consejos"
blog_posts_limit: 3
blog_posts_order: "date_desc"
```

---

### 9. CTA FINAL (PRE-FOOTER)

**Objetivo:** Última oportunidad de conversión.

**Layout:** Full-width, background accent o imagen con overlay

**Contenido:**
```html
<h2>¿Listo para Encontrar tu Próximo Hogar?</h2>
<p>Nuestro equipo está aquí para ayudarte en cada paso del camino.</p>
<button>Contactar Ahora</button>
```

**Variables:**
```yaml
cta_final_title: "{{title}}"
cta_final_subtitle: "{{subtitle}}"
cta_final_button_text: "Contactar Ahora"
cta_final_button_url: "/contacto"
cta_final_bg_type: "color" | "image"
cta_final_bg_value: "{{value}}"
```

---

## 🏘️ MARKETPLACE DE PROPIEDADES (/propiedades)

### Objetivo
Búsqueda intuitiva, filtrado eficiente, SEO por URL, conversión a detalle.

---

### ESTRUCTURA

**Layout:**
- Sidebar izquierda (filtros) - 25% ancho
- Resultados derecha - 75% ancho
- Mobile: filtros colapsables en modal

---

### FILTROS (SIDEBAR)

**Orden de prioridad:**

1. **Tipo de Operación** (tabs)
   - Venta
   - Arriendo

2. **Tipo de Propiedad** (checkboxes)
   - Casa
   - Departamento
   - Terreno
   - Oficina
   - Local Comercial

3. **Ubicación**
   - Región (dropdown)
   - Comuna (dropdown con search)
   - Barrio (opcional)

4. **Precio** (range slider)
   - Min: {{price_min}}
   - Max: {{price_max}}
   - Formato: CLP

5. **Dormitorios** (buttons)
   - 1+ | 2+ | 3+ | 4+ | 5+

6. **Baños** (buttons)
   - 1+ | 2+ | 3+ | 4+

7. **Superficie** (range)
   - M² construidos
   - M² terreno (si aplica)

8. **Filtros Adicionales** (colapsable)
   - Estacionamientos
   - Bodegas
   - Amoblado / Sin amoblar
   - Mascotas permitidas
   - Orientación

**UX:**
- Filtros sticky al scroll
- Contador de resultados en tiempo real
- Botón "Limpiar filtros" visible
- Apply automático (sin botón "buscar")

---

### RESULTADOS

**Header:**
- Total de resultados: "{{count}} propiedades encontradas"
- Ordenar por:
  - Más recientes
  - Precio: menor a mayor
  - Precio: mayor a menor
  - Superficie: mayor a menor

**Layout de Cards:**
- Grid: 2 columnas desktop, 1 columna mobile
- Lazy loading (cargar 12 a la vez)
- Infinite scroll o paginación

**Card de Propiedad:**
```
[Imagen principal - hover muestra más fotos]
[Badge: Nuevo / Destacado]
[Precio: $XXX.XXX.XXX]
[Dirección: Calle, Comuna]
[Tipo: Casa / Depto]
[Specs: 3d | 2b | 2e | 120m²]
[Descripción corta: 1 línea]
[CTA: Ver Detalles]
[Ícono: Favorito]
```

**Hover State:**
- Elevación sutil
- Border accent
- Carrusel de fotos (opcional)

---

### SEO CRITICAL

**URLs indexables por filtro:**

Ejemplos:
```
/propiedades
/propiedades/venta
/propiedades/arriendo
/propiedades/venta/casa
/propiedades/venta/casa/las-condes
/propiedades/arriendo/departamento/providencia
```

**Canonical tags:** Evitar duplicados

**Meta titles dinámicos:**
```
"{{tipo}} en {{comuna}} - {{operation}} | {{company}}"
"Casas en Venta en Las Condes | InmoChile"
```

**H1 dinámico:**
```html
<h1>{{tipo}} en {{operation}} en {{location}}</h1>
<!-- Ejemplo: "Casas en Venta en Las Condes" -->
```

---

### ESTADO VACÍO

Si no hay resultados:
- Mensaje claro: "No encontramos propiedades con estos filtros"
- Sugerencias:
  - Ampliar rango de precio
  - Cambiar ubicación
  - Contactar asesor
- CTA: "Ver todas las propiedades"

---

### VARIABLES

```yaml
marketplace_title: "Propiedades en {{location}}"
marketplace_filters:
  operation: ["Venta", "Arriendo"]
  property_types: ["Casa", "Departamento", "Terreno", "Oficina"]
  price_min: {{min}}
  price_max: {{max}}
  bedrooms_options: [1, 2, 3, 4, 5]
  bathrooms_options: [1, 2, 3, 4]
marketplace_results_per_page: 12
marketplace_sort_options:
  - label: "Más recientes"
    value: "date_desc"
  - label: "Precio: menor a mayor"
    value: "price_asc"
  - label: "Precio: mayor a menor"
    value: "price_desc"
```

---

## 🏡 PÁGINA INDIVIDUAL DE PROPIEDAD (/propiedades/[slug])

### Objetivo
Máxima conversión: contacto o agendamiento de visita.

---

### ESTRUCTURA

#### 1. GALERÍA DE IMÁGENES (HERO)

**Layout:**
- Desktop: Grid 2x2 (imagen principal más grande a la izquierda)
- Click abre lightbox con todas las fotos
- Mínimo 8 fotos, ideal 15-20

**Controles:**
- Contador: "1 / 20"
- Botón "Ver todas las fotos"
- Thumbnails navegables

**Calidad:**
- Imágenes alta resolución
- Lazy loading para fotos no visibles
- WebP con fallback JPG

---

#### 2. INFORMACIÓN PRINCIPAL (STICKY SIDEBAR)

**Ubicación:** Sidebar derecho (desktop), bajo galería (mobile)

**Contenido:**
```html
<div class="property-summary">
  <span class="property-type">{{tipo}}</span>
  <h1>{{direccion}}, {{comuna}}</h1>
  
  <div class="property-price">
    <strong>{{precio}}</strong>
    <span>{{operacion}}</span>
  </div>
  
  <div class="property-specs">
    <span>{{dormitorios}} dorm</span>
    <span>{{baños}} baños</span>
    <span>{{estacionamientos}} est</span>
    <span>{{superficie}} m²</span>
  </div>
  
  <button class="btn-primary">Agendar Visita</button>
  <button class="btn-secondary">Consultar Precio</button>
  
  <div class="agent-contact">
    <img src="{{agent_photo}}" alt="{{agent_name}}">
    <div>
      <strong>{{agent_name}}</strong>
      <span>{{agent_role}}</span>
      <a href="tel:{{agent_phone}}">{{agent_phone}}</a>
    </div>
  </div>
</div>
```

**Comportamiento:**
- Desktop: Sticky hasta límite de contenido
- Mobile: Botones fijos en bottom (sticky CTA bar)

---

#### 3. DESCRIPCIÓN

**Título:**
```html
<h2>Acerca de Esta Propiedad</h2>
```

**Contenido:**
- Párrafos cortos (máx 3 líneas cada uno)
- Bullets para highlights
- Formato legible (line-height 1.7)

**Ejemplo:**
```
Hermosa casa en el corazón de Las Condes, con amplios espacios y acabados de lujo. Perfecta para familias que buscan comodidad y tranquilidad.

Destacados:
• Living-comedor con doble altura
• Cocina equipada con electrodomésticos premium
• Dormitorio principal en suite con walk-in closet
• Terraza con vista panorámica
• Jardín privado con quincho
```

---

#### 4. CARACTERÍSTICAS DETALLADAS

**Layout:** Grid 2-3 columnas

**Categorías:**

**Generales:**
- Superficie total
- Superficie útil
- Año de construcción
- Orientación
- Pisos / Niveles

**Ambientes:**
- Dormitorios
- Baños
- Toilettes
- Living
- Comedor
- Cocina
- Logia / Terraza

**Adicionales:**
- Estacionamientos
- Bodegas
- Calefacción
- Amoblado
- Mascotas

**Edificio / Condominio:**
- Ascensor
- Conserje
- Gimnasio
- Piscina
- Quincho
- Áreas verdes

**Variables:**
```yaml
property_features:
  general:
    - label: "Superficie Total"
      value: "{{value}} m²"
      icon: "{{icon}}"
  environments:
    - label: "Dormitorios"
      value: "{{value}}"
  amenities:
    - label: "Piscina"
      value: true/false
```

---

#### 5. UBICACIÓN Y MAPA

**Título:**
```html
<h2>Ubicación</h2>
```

**Contenido:**
- Mapa interactivo (Google Maps / Mapbox)
- Pin en ubicación exacta O zona aproximada (según privacidad)
- Radio de 1km con puntos de interés:
  - Colegios
  - Supermercados
  - Metro / Transporte
  - Hospitales
  - Parques

**Texto adicional:**
```
Esta propiedad se encuentra en {{comuna}}, una de las zonas más cotizadas de Santiago, con excelente conectividad y servicios.
```

---

#### 6. VIDEO (OPCIONAL)

Si existe video tour:
- Embed de YouTube / Vimeo
- Thumbnail atractivo
- Play automático al hacer click

---

#### 7. TOUR VIRTUAL 360° (PREMIUM)

Si existe:
- Embed de Matterport o similar
- Botón destacado: "Ver Tour Virtual"

---

#### 8. CALCULADORA DE CRÉDITO (OPCIONAL)

**Campos:**
- Precio de la propiedad (pre-llenado)
- Pie (% o CLP)
- Plazo (años)
- Tasa de interés (variable o fija)

**Resultado:**
- Cuota mensual aproximada
- Disclaimer legal
- CTA: "Hablar con un asesor financiero"

---

#### 9. PROPIEDADES RELACIONADAS

**Título:**
```html
<h2>Propiedades Similares</h2>
```

**Criterio:**
- Misma comuna
- Rango de precio similar (+/- 20%)
- Mismo tipo de propiedad
- Límite: 3-6 propiedades

**Layout:** Igual a cards de marketplace

---

#### 10. FORMULARIO DE CONTACTO (STICKY)

**Ubicación:** Sidebar o modal

**Campos:**
- Nombre completo
- Email
- Teléfono
- Mensaje (opcional, pre-llenado con "Estoy interesado en esta propiedad")

**CTA:** "Enviar Consulta"

**UX:**
- Validación en tiempo real
- Mensaje de éxito claro
- Copia enviada al usuario (opcional)

---

### SEO

**H1:**
```html
<h1>{{tipo}} en {{operacion}} en {{direccion}}, {{comuna}}</h1>
<!-- "Casa en Venta en Av. Las Condes 12345, Las Condes" -->
```

**Meta Title:**
```
"{{tipo}} en {{operacion}} - {{comuna}} | Ref: {{id}} | {{company}}"
```

**Meta Description:**
```
"{{tipo}} de {{dorm}}d y {{baños}}b en {{comuna}}. {{precio}}. {{highlight_1}}. Agenda tu visita hoy."
```

**Schema Markup (JSON-LD):**
```json
{
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  "name": "{{title}}",
  "description": "{{description}}",
  "url": "{{property_url}}",
  "image": ["{{image_1}}", "{{image_2}}"],
  "price": "{{price}}",
  "priceCurrency": "CLP",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "{{street}}",
    "addressLocality": "{{comuna}}",
    "addressRegion": "{{region}}",
    "addressCountry": "CL"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "{{lat}}",
    "longitude": "{{lng}}"
  },
  "numberOfRooms": "{{rooms}}",
  "floorSize": {
    "@type": "QuantitativeValue",
    "value": "{{size}}",
    "unitCode": "MTK"
  }
}
```

---

## 🏘️ COMUNIDADES (/comunidades/[zona])

### Objetivo
Landing SEO por zona geográfica, posicionamiento local.

---

### ESTRUCTURA

#### 1. HERO

**Visual:** Imagen icónica de la zona (skyline, parque, calle)

**Contenido:**
```html
<h1>Propiedades en {{zona}}</h1>
<p>Descubre por qué {{zona}} es uno de los barrios más buscados de {{ciudad}}</p>
```

---

#### 2. SOBRE LA ZONA

**Título:**
```html
<h2>Vivir en {{zona}}</h2>
```

**Contenido:**
- Descripción de 2-3 párrafos
- Highlights:
  - Transporte y conectividad
  - Colegios y educación
  - Comercio y servicios
  - Parques y recreación
  - Seguridad

**Ejemplo (Las Condes):**
```
Las Condes es una de las comunas más exclusivas de Santiago, conocida por su excelente calidad de vida, seguridad y oferta de servicios. Con amplias áreas verdes, centros comerciales de primer nivel y conectividad directa con el Metro, es ideal para familias y profesionales.

Destacados:
• Metro Línea 1 y Línea 6
• Colegios bilingües de prestigio
• Parque Araucano y Bicentenario
• Centros comerciales: Parque Arauco, Alto Las Condes
```

---

#### 3. ESTADÍSTICAS DE LA ZONA

**Métricas:**
- Precio promedio m²
- Propiedades disponibles
- Tiempo promedio de venta
- Plusvalía últimos 5 años

**Layout:** 4 columnas

---

#### 4. PROPIEDADES EN LA ZONA

**Filtros simplificados:**
- Tipo de operación
- Tipo de propiedad
- Rango de precio

**Resultados:** Igual a marketplace

---

#### 5. MAPA DE LA ZONA

Mapa con:
- Todas las propiedades disponibles (pins)
- Puntos de interés
- Metro / Transporte
- Parques

---

#### 6. BARRIOS DENTRO DE LA ZONA (SI APLICA)

Ejemplo: Las Condes tiene sub-zonas como El Golf, Los Dominicos, etc.

Grid de sub-zonas con link a filtro específico.

---

### SEO

**H1:**
```html
<h1>Propiedades en {{zona}}, {{ciudad}}</h1>
```

**Meta Title:**
```
"Casas y Departamentos en Venta/Arriendo en {{zona}} | {{company}}"
```

**Meta Description:**
```
"Encuentra tu propiedad ideal en {{zona}}. {{property_count}} casas y departamentos disponibles. Conoce precios, ubicaciones y más."
```

**Content Strategy:**
- Crear artículo de blog: "Guía Completa para Vivir en {{zona}}"
- Video tour de la zona
- Testimonios de clientes que compraron ahí

---

## 💼 COMPRAR (/comprar)

### Objetivo
Educar al comprador, generar confianza, convertir a consulta.

---

### ESTRUCTURA

#### 1. HERO

```html
<h1>Compra tu Próximo Hogar con Confianza</h1>
<p>Te acompañamos en cada paso del proceso, desde la búsqueda hasta la firma.</p>
```

---

#### 2. PROCESO DE COMPRA (PASO A PASO)

**Layout:** Timeline o cards numerados

**Pasos:**

1. **Asesoría Inicial** (sin costo)
   - Entendemos tus necesidades
   - Definimos presupuesto
   - Mostramos opciones

2. **Búsqueda Personalizada**
   - Acceso a propiedades exclusivas
   - Visitas coordinadas
   - Información detallada

3. **Negociación**
   - Análisis de mercado
   - Oferta estratégica
   - Respaldo legal

4. **Crédito Hipotecario**
   - Asesoría financiera
   - Conexión con bancos
   - Mejor tasa del mercado

5. **Firma y Entrega**
   - Gestión de escritura
   - Inspección final
   - Entrega de llaves

---

#### 3. BENEFICIOS DE TRABAJAR CON NOSOTROS

**Grid 3 columnas:**

- **Asesoría Sin Costo**
  Nuestro servicio no tiene costo para compradores.

- **Red Exclusiva**
  Acceso a propiedades antes de publicarse.

- **Experiencia Comprobada**
  {{years}} años y {{sales}} ventas exitosas.

---

#### 4. PREGUNTAS FRECUENTES (FAQ)

**Accordion:**

- ¿Cuánto tengo que pagar de pie?
- ¿Cuánto demora el proceso?
- ¿Puedo comprar con crédito hipotecario?
- ¿Qué gastos adicionales debo considerar?
- ¿Cómo sé si el precio es justo?

---

#### 5. CALCULADORA DE CRÉDITO

Embed o link a calculadora.

---

#### 6. CTA FINAL

```html
<h2>¿Listo para Comenzar tu Búsqueda?</h2>
<button>Hablar con un Asesor</button>
```

---

### CONTENIDO ADICIONAL (SEO)

**Blog relacionado:**
- "Guía Completa para Comprar tu Primera Casa en Chile"
- "10 Errores que Debes Evitar al Comprar una Propiedad"
- "Cómo Calcular Cuánto Puedes Pagar de Dividendo"

---

## 🏠 VENDER (/vender)

### Objetivo
Captar vendedores, ofrecer tasación gratuita.

---

### ESTRUCTURA

#### 1. HERO

```html
<h1>Vende tu Propiedad Rápido y al Mejor Precio</h1>
<p>Tasación gratuita, marketing profesional y asesoría en todo el proceso.</p>
<button>Tasar mi Propiedad Gratis</button>
```

---

#### 2. PROCESO DE VENTA

**Pasos:**

1. **Tasación Gratuita**
   - Visita a tu propiedad
   - Análisis de mercado
   - Precio sugerido

2. **Preparación**
   - Fotos profesionales
   - Tour virtual (opcional)
   - Staging (si aplica)

3. **Marketing**
   - Publicación en portales
   - Redes sociales
   - Base de compradores calificados

4. **Visitas y Negociación**
   - Coordinamos visitas
   - Negociamos ofertas
   - Maximizamos tu precio

5. **Cierre**
   - Gestión legal
   - Firma de escritura
   - Pago seguro

---

#### 3. BENEFICIOS

- **Vendemos {{X}}% más rápido que el promedio**
- **Marketing profesional incluido**
- **Red de {{X}} compradores activos**
- **Asesoría legal incluida**

---

#### 4. FORMULARIO DE TASACIÓN

**Campos:**
- Tipo de propiedad
- Ubicación (comuna, calle)
- Superficie aproximada
- Dormitorios / Baños
- Nombre
- Email
- Teléfono

**CTA:** "Solicitar Tasación Gratuita"

---

#### 5. TESTIMONIOS DE VENDEDORES

3 casos de éxito con foto.

---

#### 6. PREGUNTAS FRECUENTES

- ¿Cuánto cuesta vender con ustedes?
- ¿En cuánto tiempo venden?
- ¿Qué incluye el servicio de marketing?
- ¿Puedo vender por mi cuenta después?

---

## 👤 SOBRE NOSOTROS (/sobre-nosotros)

### Objetivo
Humanizar la marca, construir confianza, destacar experiencia.

---

### ESTRUCTURA

#### 1. HERO

**Visual:** Foto del equipo, oficina o fundador

```html
<h1>{{company_name}}: {{years}} Años Conectando Familias con Hogares</h1>
```

---

#### 2. NUESTRA HISTORIA

**Contenido:**
- Párrafo de origen (2-3 párrafos)
- Misión y valores
- Hitos importantes

**Ejemplo:**
```
Fundada en {{year}} por {{founder_name}}, {{company}} nació con la misión de transformar la experiencia de comprar y vender propiedades en Chile.

Con más de {{years}} años en el mercado, hemos ayudado a más de {{clients}} familias a encontrar su hogar ideal, siempre con transparencia, profesionalismo y cercanía.
```

---

#### 3. EL EQUIPO

**Layout:** Grid de agentes

**Card de Agente:**
```
[Foto profesional]
[Nombre]
[Rol / Especialidad]
[Teléfono]
[Email]
[LinkedIn (opcional)]
```

---

#### 4. MÉTRICAS / LOGROS

- Propiedades vendidas
- Clientes satisfechos
- Años de experiencia
- Zonas de cobertura

---

#### 5. CERTIFICACIONES / AFILIACIONES

Logos de:
- Cámara Chilena de la Construcción
- Asociación de Corredores de Propiedades
- Certificaciones internacionales (si aplica)

---

#### 6. VALORES

Grid de 4-6 valores con ícono:
- Transparencia
- Profesionalismo
- Compromiso
- Innovación
- Cercanía
- Resultados

---

## 💬 TESTIMONIOS (/testimonios)

### Objetivo
Prueba social masiva, casos reales.

---

### ESTRUCTURA

#### 1. HERO

```html
<h1>Lo que Dicen Nuestros Clientes</h1>
<p>Más de {{count}} familias confían en nosotros</p>
```

---

#### 2. GRID DE TESTIMONIOS

**Layout:** Masonry o grid 3 columnas

**Card:**
```
[Rating: ★★★★★]
[Quote]
[Foto del cliente]
[Nombre]
[Rol: Comprador / Vendedor]
[Ubicación]
```

**Filtro:**
- Todos
- Compradores
- Vendedores

---

#### 3. VIDEO TESTIMONIOS (SI EXISTEN)

Sección especial con 2-3 videos destacados.

---

#### 4. CTA

```html
<h2>¿Quieres Ser Nuestro Próximo Cliente Feliz?</h2>
<button>Contactar</button>
```

---

## 📝 BLOG (/blog)

### Objetivo
SEO orgánico, educar, posicionar como expertos.

---

### ESTRUCTURA

#### 1. HERO

```html
<h1>Blog Inmobiliario</h1>
<p>Noticias, consejos y tendencias del mercado chileno</p>
```

---

#### 2. ARTÍCULO DESTACADO

Card grande con:
- Imagen
- Categoría
- Título
- Excerpt
- CTA: "Leer más"

---

#### 3. CATEGORÍAS

Tabs o filtros:
- Todos
- Mercado Inmobiliario
- Consejos de Compra
- Consejos de Venta
- Guías de Barrios
- Tendencias y Diseño
- Financiamiento

---

#### 4. GRID DE ARTÍCULOS

Layout: 3 columnas, paginación o infinite scroll

---

### CATEGORÍAS DE CONTENIDO SUGERIDAS

**Mercado Inmobiliario:**
- "Estado del Mercado Inmobiliario en Santiago 2024"
- "Zonas con Mayor Plusvalía en Chile"
- "Predicciones del Mercado para 2025"

**Consejos de Compra:**
- "Guía Completa para Comprar tu Primera Casa"
- "Cómo Elegir el Barrio Perfecto para tu Familia"
- "10 Errores Comunes al Comprar Propiedad"

**Consejos de Venta:**
- "Cómo Preparar tu Casa para Vender Rápido"
- "Errores que Ahuyentan a los Compradores"
- "Staging: Cómo Hacer que tu Propiedad Luzca Mejor"

**Guías de Barrios:**
- "Vivir en Las Condes: Guía Completa"
- "Providencia vs Ñuñoa: ¿Dónde Conviene Más?"

**Financiamiento:**
- "Cómo Calcular tu Capacidad de Endeudamiento"
- "Guía de Crédito Hipotecario en Chile"
- "Subsidios Habitacionales: ¿Calificas?"

---

### PÁGINA DE ARTÍCULO (/blog/[slug])

**Estructura:**

1. Hero con imagen destacada
2. Meta info: autor, fecha, categoría, tiempo de lectura
3. Contenido (H2, H3, párrafos, imágenes)
4. CTA intermedio (después de 40% del contenido)
5. Artículos relacionados
6. Formulario de suscripción

**SEO:**
- H1: Título del artículo
- Meta description: Excerpt de 155 caracteres
- Schema Article
- Internal linking a propiedades relacionadas

---

## 📞 CONTACTO (/contacto)

### Objetivo
Múltiples formas de contacto, reducir fricción.

---

### ESTRUCTURA

#### 1. HERO

```html
<h1>Estamos Aquí para Ayudarte</h1>
<p>Contáctanos y te responderemos en menos de 24 horas</p>
```

---

#### 2. FORMULARIO

**Campos:**
- Nombre completo
- Email
- Teléfono
- Asunto (dropdown):
  - Quiero comprar
  - Quiero vender
  - Consulta sobre una propiedad
  - Otro
- Mensaje

**CTA:** "Enviar Mensaje"

---

#### 3. INFORMACIÓN DE CONTACTO

**Layout:** Sidebar o columna derecha

- **Teléfono**: {{phone}}
- **WhatsApp**: {{whatsapp}}
- **Email**: {{email}}
- **Dirección**: {{address}}
- **Horario**: Lunes a Viernes, 9:00 - 18:00

**Redes sociales:**
- Instagram
- Facebook
- LinkedIn
- YouTube (si aplica)

---

#### 4. MAPA

Embed de Google Maps con ubicación de oficina.

---

#### 5. AGENTES DE VENTAS

Lista de agentes con contacto directo (opcional).

---

## 🦶 FOOTER (GLOBAL)

### Estructura

**Layout:** 4 columnas (desktop), accordion (mobile)

#### COLUMNA 1: EMPRESA

- Logo
- Tagline
- Redes sociales

#### COLUMNA 2: NAVEGACIÓN

- Propiedades
- Comunidades
- Comprar
- Vender
- Blog
- Contacto

#### COLUMNA 3: RECURSOS

- Tasación Gratuita
- Guía del Comprador
- Guía del Vendedor
- Preguntas Frecuentes
- Términos y Condiciones
- Política de Privacidad

#### COLUMNA 4: CONTACTO

- Dirección
- Teléfono
- Email
- Horario

#### BOTTOM BAR

- Copyright: "© {{year}} {{company}}. Todos los derechos reservados."
- Disclaimer legal
- Créditos (opcional)

---

## COMPONENTES REUTILIZABLES

---

### 1. CARD DE PROPIEDAD

**Variantes:**
- Standard (marketplace)
- Compact (relacionadas)
- Featured (destacadas en home)

**Props:**
```typescript
interface PropertyCard {
  id: string;
  title: string;
  address: string;
  comuna: string;
  price: number;
  currency: 'CLP' | 'UF';
  operation: 'venta' | 'arriendo';
  type: 'casa' | 'departamento' | 'terreno' | 'oficina';
  image: string;
  images?: string[];
  bedrooms: number;
  bathrooms: number;
  parking?: number;
  surface: number;
  badge?: 'nuevo' | 'destacado' | 'exclusivo';
  isFavorite?: boolean;
  slug: string;
}
```

---

### 2. FILTRO DE BÚSQUEDA

**Variantes:**
- Full (sidebar marketplace)
- Compact (hero home)
- Modal (mobile)

**Props:**
```typescript
interface SearchFilter {
  operation: 'venta' | 'arriendo' | 'all';
  propertyTypes: string[];
  location: {
    region?: string;
    comuna?: string;
  };
  priceRange: {
    min: number;
    max: number;
  };
  bedrooms?: number;
  bathrooms?: number;
  surfaceRange?: {
    min: number;
    max: number;
  };
}
```

---

### 3. FORMULARIO DE CONTACTO

**Variantes:**
- Lead simple (nombre, email, teléfono)
- Consulta propiedad (+ ref propiedad)
- Tasación (+ datos propiedad)

**Validaciones:**
- Email formato válido
- Teléfono formato chileno (+56 9 XXXX XXXX)
- Campos obligatorios marcados

---

### 4. CTA SECTION

**Props:**
```typescript
interface CTASection {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonUrl: string;
  backgroundColor?: string;
  backgroundImage?: string;
  overlay?: boolean;
}
```

---

### 5. TESTIMONIAL CARD

**Props:**
```typescript
interface Testimonial {
  id: string;
  text: string;
  authorName: string;
  authorRole: string;
  authorImage?: string;
  rating?: number; // 1-5
  location?: string;
}
```

---

### 6. STAT / METRIC

**Props:**
```typescript
interface Stat {
  value: string | number;
  label: string;
  icon?: string;
  suffix?: string;
  prefix?: string;
}
```

---

### 7. BREADCRUMB

**Ubicación:** Todas las páginas internas

**Formato:**
```
Home > Propiedades > Venta > Casa > Las Condes > [Propiedad]
```

**SEO:** Schema BreadcrumbList

---

## ESTRATEGIA SEO

---

### 1. ARQUITECTURA DE URLs

**Estructura limpia:**
```
/
/propiedades
/propiedades/venta
/propiedades/venta/casa
/propiedades/venta/casa/las-condes
/propiedades/[slug]
/comunidades
/comunidades/[zona]
/blog
/blog/[categoria]
/blog/[categoria]/[slug]
```

**Reglas:**
- Siempre lowercase
- Usar guiones, nunca underscores
- Evitar parámetros en URL cuando sea posible
- Canonical tags para evitar duplicados

---

### 2. JERARQUÍA DE HEADINGS

**Regla de oro: 1 H1 por página**

**Estructura típica:**
```html
<h1>Título principal de la página</h1>

<h2>Sección 1</h2>
  <h3>Subsección 1.1</h3>
  <h3>Subsección 1.2</h3>

<h2>Sección 2</h2>
  <h3>Subsección 2.1</h3>
```

**Nunca:**
- Saltar niveles (H1 → H3)
- Usar headings por estilo (usar CSS)
- Múltiples H1

---

### 3. META TAGS (TEMPLATES)

**Home:**
```html
<title>{{company}} - Propiedades en Venta y Arriendo en {{city}}</title>
<meta name="description" content="Encuentra casas, departamentos y terrenos en {{city}}. Más de {{years}} años de experiencia. Asesoría gratuita.">
```

**Marketplace:**
```html
<title>{{operation}} de {{type}} en {{location}} | {{company}}</title>
<meta name="description" content="{{count}} {{type}}s en {{operation}} en {{location}}. Precios desde {{min_price}}. Encuentra tu propiedad ideal hoy.">
```

**Propiedad:**
```html
<title>{{type}} en {{operation}} - {{address}}, {{comuna}} | {{company}}</title>
<meta name="description" content="{{type}} de {{beds}}d y {{baths}}b en {{comuna}}. {{price}}. {{highlight}}. Agenda tu visita.">
```

**Blog:**
```html
<title>{{article_title}} | Blog {{company}}</title>
<meta name="description" content="{{excerpt}}">
```

---

### 4. SCHEMA MARKUP (JSON-LD)

**Organization (Global):**
```json
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "{{company_name}}",
  "url": "{{website_url}}",
  "logo": "{{logo_url}}",
  "image": "{{image_url}}",
  "description": "{{description}}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "{{street}}",
    "addressLocality": "{{city}}",
    "addressRegion": "{{region}}",
    "postalCode": "{{postal_code}}",
    "addressCountry": "CL"
  },
  "telephone": "{{phone}}",
  "email": "{{email}}",
  "sameAs": [
    "{{instagram_url}}",
    "{{facebook_url}}",
    "{{linkedin_url}}"
  ]
}
```

**RealEstateListing (Propiedades):**
```json
{
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  "name": "{{property_title}}",
  "description": "{{description}}",
  "url": "{{property_url}}",
  "image": ["{{image_1}}", "{{image_2}}"],
  "price": "{{price}}",
  "priceCurrency": "CLP",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "{{street}}",
    "addressLocality": "{{comuna}}",
    "addressRegion": "{{region}}",
    "addressCountry": "CL"
  },
  "numberOfRooms": "{{rooms}}",
  "floorSize": {
    "@type": "QuantitativeValue",
    "value": "{{size}}",
    "unitCode": "MTK"
  }
}
```

**Article (Blog):**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "{{title}}",
  "image": "{{featured_image}}",
  "datePublished": "{{date_published}}",
  "dateModified": "{{date_modified}}",
  "author": {
    "@type": "Person",
    "name": "{{author_name}}"
  },
  "publisher": {
    "@type": "Organization",
    "name": "{{company_name}}",
    "logo": {
      "@type": "ImageObject",
      "url": "{{logo_url}}"
    }
  },
  "description": "{{description}}"
}
```

**BreadcrumbList (Todas las páginas):**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "{{home_url}}"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "{{page_name}}",
      "item": "{{page_url}}"
    }
  ]
}
```

---

### 5. IMÁGENES (SEO)

**Naming:**
- Descriptivo: `casa-3-dormitorios-las-condes-001.jpg`
- No usar: `IMG_1234.jpg`

**Alt text:**
- Descriptivo y específico
- Incluir ubicación y tipo
- Ejemplo: "Living con doble altura en casa de Las Condes"

**Optimización:**
- WebP con fallback JPG
- Tamaño máximo: 200KB por imagen
- Lazy loading
- Responsive images (srcset)

---

### 6. INTERNAL LINKING

**Estrategia:**
- Desde blog a propiedades relacionadas
- Desde propiedades a comunidades
- Desde comunidades a propiedades
- Footer links a todas las páginas importantes

**Anchor text:**
- Natural y descriptivo
- No siempre la misma keyword
- Ejemplo: "casas en Las Condes", "propiedades en venta", "departamentos en Providencia"

---

### 7. CONTENIDO DUPLICADO

**Evitar:**
- Misma descripción en múltiples propiedades
- Copy-paste de portales externos
- Páginas de filtros sin contenido único

**Soluciones:**
- Canonical tags
- Meta robots noindex para filtros sin valor SEO
- Contenido único por zona/categoría

---

### 8. VELOCIDAD Y CORE WEB VITALS

**Objetivos:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

**Tácticas:**
- Lazy loading de imágenes
- Code splitting
- CDN para assets
- Minificación CSS/JS
- Server-side rendering o Static Site Generation

---

### 9. MOBILE-FIRST

**Checklist:**
- Touch targets mínimo 44x44px
- Texto legible sin zoom (16px mínimo)
- No usar flash o plugins
- Viewport meta tag
- Responsive images

---

### 10. CONTENIDO FRESCO

**Estrategia:**
- Blog: 2-4 artículos/mes mínimo
- Actualizar páginas de zonas con datos nuevos
- Casos de éxito y testimonios nuevos
- Newsletter mensual (opcional)

---

## PERFORMANCE Y UX

---

### 1. TIEMPOS DE CARGA

**Objetivos:**
- First paint: < 1s
- Interactive: < 3s
- Full load: < 5s

**Técnicas:**
- Critical CSS inline
- Defer non-critical JS
- Lazy loading
- CDN
- Image optimization
- Caching estratégico

---

### 2. ANIMACIONES

**Permitidas:**
```css
/* Fade in al scroll */
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Hover en cards */
.property-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.property-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

/* Botones */
.btn {
  transition: all 0.2s ease;
}

.btn:hover {
  transform: translateY(-2px);
}
```

**Prohibidas:**
- Parallax pesado (afecta performance)
- Animaciones largas (> 0.8s)
- Efectos "wow" innecesarios
- Autoplay de videos con sonido

---

### 3. ACCESIBILIDAD

**Checklist:**
- Contraste de color mínimo 4.5:1
- Alt text en todas las imágenes
- Labels en todos los inputs
- Navegación por teclado funcional
- ARIA labels donde sea necesario
- Skip links
- Focus visible

**Herramientas:**
- Lighthouse
- WAVE
- axe DevTools

---

### 4. FORMULARIOS (UX)

**Buenas prácticas:**
- Labels siempre visibles (no placeholder como label)
- Validación en tiempo real (no solo al submit)
- Mensajes de error claros
- Autocompletado (autocomplete attribute)
- Formato de teléfono chileno automático
- Estados de loading visibles
- Mensaje de éxito claro
- Mobile-friendly (inputs grandes)

---

### 5. CHAT EN VIVO

**Recomendación:** Servicio externo

**Opciones:**
- Tidio
- Tawk.to
- Intercom
- WhatsApp Business API

**Ubicación:**
- Esquina inferior derecha
- Colapsable
- No intrusivo
- Con badge de notificación

**Comportamiento:**
- No auto-abrir
- Mensaje de bienvenida automático
- Disponibilidad horaria visible
- Respuestas automáticas fuera de horario

---

### 6. FAVORITOS (WISHLIST)

**Funcionalidad:**
- Guardar propiedades (localStorage o cuenta)
- Ícono corazón en cards
- Página dedicada de favoritos
- Comparador (opcional)
- Enviar favoritos por email

---

### 7. COMPARADOR DE PROPIEDADES

**Layout:** Tabla comparativa

**Campos:**
- Imagen
- Precio
- Ubicación
- Dormitorios
- Baños
- Superficie
- Todas las características

**Límite:** 3-4 propiedades

---

### 8. NOTIFICACIONES

**Tipos:**
- Nueva propiedad en zona deseada
- Bajada de precio
- Propiedad similar disponible

**Canales:**
- Email (principal)
- WhatsApp (opcional)
- Push notifications (web)

---

### 9. MAPAS INTERACTIVOS

**Funcionalidad:**
- Filtrar propiedades en mapa
- Clusters para múltiples propiedades
- Card preview al hacer click
- Draw polygon para buscar por área
- Layers: transporte, colegios, servicios

---

### 10. ERROR HANDLING

**Páginas necesarias:**

**404:**
```html
<h1>Página no encontrada</h1>
<p>La propiedad que buscas pudo haber sido vendida o ya no está disponible.</p>
<button>Ver Propiedades Similares</button>
<button>Volver al Home</button>
```

**500:**
```html
<h1>Algo salió mal</h1>
<p>Estamos trabajando para solucionarlo. Intenta de nuevo en unos minutos.</p>
<button>Reintentar</button>
```

**Propiedad vendida:**
```html
<h1>Esta Propiedad ya fue Vendida</h1>
<p>Mira estas propiedades similares que podrían interesarte:</p>
[Cards de propiedades similares]
```

---

## VARIABLES DEL SISTEMA

### Variables Globales (Site-wide)

```yaml
# IDENTIDAD
company_name: "{{company_name}}"
company_tagline: "{{tagline}}"
company_description: "{{description}}"
company_logo: "{{logo_url}}"
company_logo_dark: "{{logo_dark_url}}"

# CONTACTO
contact_phone: "{{phone}}"
contact_whatsapp: "{{whatsapp}}"
contact_email: "{{email}}"
contact_address_street: "{{street}}"
contact_address_city: "{{city}}"
contact_address_region: "{{region}}"
contact_address_postal_code: "{{postal}}"
contact_hours: "{{hours}}"

# SOCIAL MEDIA
social_instagram: "{{url}}"
social_facebook: "{{url}}"
social_linkedin: "{{url}}"
social_youtube: "{{url}}"

# MÉTRICAS
metrics_years: {{years}}
metrics_properties_sold: {{count}}
metrics_clients: {{count}}
metrics_total_sales: "{{amount}}"

# SEO
seo_default_title: "{{company_name}} - Propiedades en {{city}}"
seo_default_description: "{{description}}"
seo_default_image: "{{image_url}}"
seo_keywords: ["{{keyword1}}", "{{keyword2}}"]

# CONFIGURACIÓN
site_language: "es-CL"
site_currency: "CLP"
site_timezone: "America/Santiago"
site_date_format: "DD/MM/YYYY"
```

---

### Variables por Página

**Home:**
```yaml
home_hero_title: "{{title}}"
home_hero_subtitle: "{{subtitle}}"
home_hero_media: "{{url}}"
home_featured_properties_limit: 6
home_communities_featured: ["{{zone1}}", "{{zone2}}"]
home_testimonial_id: "{{id}}"
home_blog_posts_limit: 3
```

**Marketplace:**
```yaml
marketplace_results_per_page: 12
marketplace_default_sort: "date_desc"
marketplace_filters_enabled: ["price", "location", "type", "bedrooms"]
marketplace_price_min: {{min}}
marketplace_price_max: {{max}}
```

**Propiedad:**
```yaml
property_images_min: 8
property_related_limit: 6
property_show_calculator: true
property_show_virtual_tour: true
property_agent_visible: true
```

---

### Variables de Diseño (CSS Custom Properties)

Ya definidas en sección "Sistema de Diseño".

---

## INTEGRACIONES RECOMENDADAS

### 1. CRM / LEAD MANAGEMENT
- HubSpot
- Salesforce
- Zoho CRM
- Custom solution

### 2. PROPERTY MANAGEMENT
- Properati API
- Portal Inmobiliario API
- Custom CMS

### 3. ANALYTICS
- Google Analytics 4 (obligatorio)
- Google Tag Manager
- Hotjar / Microsoft Clarity (heatmaps)
- Facebook Pixel

### 4. EMAIL MARKETING
- Mailchimp
- SendGrid
- Brevo (ex Sendinblue)

### 5. CHAT
- Tidio
- Tawk.to
- Intercom
- WhatsApp Business API

### 6. MAPAS
- Google Maps API
- Mapbox

### 7. PAYMENT (SI APLICA)
- Transbank
- Flow
- Mercado Pago

---

## CHECKLIST DE IMPLEMENTACIÓN

### FASE 1: FUNDAMENTOS (SEMANA 1-2)
- [ ] Sistema de diseño (colores, tipografía, espaciado)
- [ ] Componentes base (botones, cards, inputs)
- [ ] Navegación y footer
- [ ] Home básico (hero + featured)
- [ ] Configuración SEO base

### FASE 2: CORE FEATURES (SEMANA 3-4)
- [ ] Marketplace con filtros
- [ ] Página de propiedad individual
- [ ] Formularios de contacto
- [ ] Sistema de búsqueda

### FASE 3: CONTENIDO (SEMANA 5-6)
- [ ] Páginas estáticas (Comprar, Vender, Sobre Nosotros)
- [ ] Blog (estructura y primeros artículos)
- [ ] Comunidades/Zonas
- [ ] Testimonios

### FASE 4: OPTIMIZACIÓN (SEMANA 7-8)
- [ ] Performance optimization
- [ ] SEO técnico (schema, metas, canonicals)
- [ ] Accesibilidad
- [ ] Testing cross-browser
- [ ] Mobile optimization

### FASE 5: INTEGRACIONES (SEMANA 9-10)
- [ ] CRM
- [ ] Analytics
- [ ] Chat en vivo
- [ ] Email marketing
- [ ] Mapas

### FASE 6: LAUNCH (SEMANA 11-12)
- [ ] QA completo
- [ ] User testing
- [ ] Content population
- [ ] DNS y deploy
- [ ] Monitoring setup

---

## MANTENIMIENTO Y EVOLUCIÓN

### TAREAS SEMANALES
- [ ] Subir nuevas propiedades
- [ ] Actualizar propiedades vendidas
- [ ] Responder mensajes de contacto
- [ ] Monitorear analytics

### TAREAS MENSUALES
- [ ] Publicar 2-4 artículos de blog
- [ ] Actualizar testimonios
- [ ] Revisar y actualizar precios
- [ ] Backup completo
- [ ] Auditoría SEO básica

### TAREAS TRIMESTRALES
- [ ] Auditoría de performance
- [ ] Actualizar contenido de zonas
- [ ] User testing
- [ ] Revisar y optimizar conversiones
- [ ] Actualizar fotos de equipo

### TAREAS ANUALES
- [ ] Rediseño menor (si aplica)
- [ ] Auditoría SEO completa
- [ ] Actualizar métricas y logros
- [ ] Renovar certificados SSL
- [ ] Review completo de UX

---

## MÉTRICAS DE ÉXITO (KPIs)

### TRÁFICO
- Usuarios únicos mensuales
- Páginas vistas
- Tiempo promedio en sitio
- Bounce rate (objetivo: < 50%)

### CONVERSIÓN
- Leads generados (formularios)
- Llamadas telefónicas
- WhatsApp clicks
- Visitas agendadas

### ENGAGEMENT
- Propiedades vistas por sesión
- Búsquedas realizadas
- Artículos leídos
- Favoritos guardados

### SEO
- Keywords en top 10
- Tráfico orgánico
- Backlinks
- Domain authority

### TÉCNICO
- Core Web Vitals
- Uptime (objetivo: 99.9%)
- Tiempo de carga promedio
- Errores 404

---

## NOTAS FINALES

### ESTE DOCUMENTO ES:
✅ Una plantilla reutilizable  
✅ Escalable y adaptable  
✅ Basada en mejores prácticas  
✅ Optimizada para SEO  
✅ Enfocada en conversión  
✅ Lista para Context Engineering  

### ESTE DOCUMENTO NO ES:
❌ Código final  
❌ Contenido real (todo es variable)  
❌ Diseño visual específico  
❌ Limitado a un solo cliente  

### PRÓXIMOS PASOS:
1. Reemplazar todas las variables con datos reales
2. Elegir stack tecnológico (Next.js, WordPress, etc.)
3. Crear mockups de diseño
4. Desarrollar MVP (Home + Marketplace + Propiedad)
5. Iterar basado en feedback

---

**Fin del documento**

---

## ANEXO: NOMENCLATURA Y CONVENCIONES

### ARCHIVOS
```
/components/PropertyCard.tsx
/components/SearchFilter.tsx
/components/Button.tsx
/pages/index.tsx
/pages/propiedades/[slug].tsx
/styles/globals.css
/public/images/logo.svg
```

### CLASES CSS (BEM)
```css
.property-card {}
.property-card__image {}
.property-card__title {}
.property-card__price {}
.property-card--featured {}
```

### VARIABLES CSS
```css
--color-primary
--font-size-h1
--space-4
```

### COMMITS
```
feat: Add property search filter
fix: Resolve mobile nav issue
chore: Update dependencies
docs: Add README instructions
```

---

**Versión:** 1.0  
**Última actualización:** {{date}}  
**Autor:** Context Engineering Team  
**Licencia:** Uso interno

