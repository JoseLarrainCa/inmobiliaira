# BLUEPRINT DE ARQUITECTURA Y DISEÑO: ECOSISTEMA WEB PARA CLÍNICAS ESTÉTICAS PREMIUM (V1.0)

**Documento de Referencia Interna**
**Objetivo:** Crear el "Gold Standard" de plantillas para med spas y clínicas estéticas.
**Idioma:** Español (Conceptos técnicos en inglés según estándar de la industria).

---

## 1. Visión de Alto Nivel

### 1.1 Filosofía del Diseño
El sitio web no es simplemente una página informativa; es la extensión digital de la sala de espera de la clínica. Debe evocar **"Lujo Silencioso" (Quiet Luxury)**. El usuario debe sentir que ha entrado en un espacio seguro, limpio y exclusivo antes de siquiera conocer al doctor.

El diseño debe equilibrar una **tensión visual** entre tres pilares:
1.  **Credibilidad Médica:** Limpieza, estructura, claridad.
2.  **Estética & Belleza:** Elegancia, aspiración, armonía visual.
3.  **Seguridad Emocional:** Calidez, tonos humanos, ausencia de agresividad.

### 1.2 Lo que NO somos
*   **NO Corporativo:** Evitar azules "tech", tipografías robóticas (Arial/Roboto default) y layouts de SaaS.
*   **NO Startup:** Evitar ilustraciones flat, colores neón o animaciones frenéticas.
*   **NO Agresivo:** Evitar CTAs rojos brillantes, pop-ups invasivos o lenguaje de venta desesperada ("¡Compra ya!").
*   **NO "Cheap":** Evitar bordes negros gruesos, sombras duras (drop-shadows) y fotos de stock genéricas de "mujer con manzana".

### 1.3 Los 4 Adjetivos Core
Cada decisión de diseño debe pasar por este filtro:
1.  **Sereno:** ¿El sitio respira? (Uso masivo de espacio negativo).
2.  **Profesional:** ¿La tipografía es impecable?
3.  **Elevado:** ¿Parece una revista de editorial (Vogue/Kinfolk) más que una web?
4.  **Confiable:** ¿La navegación es intuitiva y sin fricción?

---

## 2. Benchmark y Referencias Visuales

Análisis de los estándares de excelencia del mercado para abstracción de patrones.

### 2.1 The Face Space Co
👉 [https://www.thefacespaceco.com/](https://www.thefacespaceco.com/)
*   **Tono Visual:** Minimalismo clínico cálido.
*   **Claves a abstraer:**
    *   **Tipografía:** Uso de fuentes Sans-Serif muy limpias y geométricas con mucho *tracking* (espaciado entre letras) para dar aire.
    *   **Layout:** Grids asimétricos que rompen la monotonía. Texto superpuesto parcialmente en imágenes.
    *   **Factor Premium:** La fotografía es protagonista absoluta; el texto es secundario y pequeño.

### 2.2 Stephanie Schuh Beauty
👉 [https://stephanieschuhbeauty.com/](https://stephanieschuhbeauty.com/)
*   **Tono Visual:** Íntimo, personal, "Boutique".
*   **Claves a abstraer:**
    *   **Mezcla Tipográfica:** Uso de fuentes *Serif* clásicas combinadas con *Scripts* (manuscritas) muy finas para acentos emocionales.
    *   **Colores:** Paleta monocromática en tonos tierra/piel.
    *   **Factor Premium:** Transiciones suaves entre secciones; nada corta abruptamente.

### 2.3 Aesthetics Montecito
👉 [https://www.aestheticsmontecito.com/](https://www.aestheticsmontecito.com/)
*   **Tono Visual:** Resort de lujo, spa de destino.
*   **Claves a abstraer:**
    *   **Imaginería:** Fotos de arquitectura e interiores (no solo caras). Vende el "espacio".
    *   **Botones:** Estilos "Ghost" (solo borde) muy finos y elegantes.
    *   **Factor Premium:** Sensación de amplitud. Márgenes laterales muy anchos en desktop.

### 2.4 HRA Skin / Honey Rose Aesthetics
👉 [https://hraskin.com/](https://hraskin.com/)
*   **Tono Visual:** Dermatología High-End, ciencia + naturaleza.
*   **Claves a abstraer:**
    *   **Estructura:** Uso de líneas divisorias muy finas (1px) para separar contenido, evocando fichas médicas antiguas o menús elegantes.
    *   **Navegación:** Menús simples, sin desorden.

---

## 3. Sistema de Color (Color System)

El sistema se basa en la **regla 60-30-10**: 60% Neutro Claro, 30% Neutro Medio/Secundario, 10% Acento.

### 3.1 Base Neutrals (El Lienzo - 80% del sitio)
Nunca usar `#FFFFFF` (Blanco puro) ni `#000000` (Negro puro). Son demasiado duros para la vista y rompen la sensación orgánica.

*   **Background Principal:** `Off-White` / `Bone` / `Eggshell`.
    *   *Ejemplo:* `#FAF9F7` o `#FDFCF8`.
    *   *Uso:* Fondo general de la página.
*   **Background Secundario:** `Soft Beige` / `Sand`.
    *   *Ejemplo:* `#F2EFE9` o `#EBE5DE`.
    *   *Uso:* Alternar secciones (ej. Sección de Servicios) para crear ritmo visual sin líneas duras.
*   **Texto Principal:** `Charcoal` / `Deep Earth`.
    *   *Ejemplo:* `#333333` o `#2C2A29` (Gris muy oscuro cálido).
    *   *Uso:* Párrafos y lecturas largas.

### 3.2 Accent Colors (La Personalidad - 20% variable)
Estos son los únicos colores que cambian drásticamente entre clínicas.

*   **Paleta A (Blush/Rose):** Femenino, suave, cuidado de la piel.
*   **Paleta B (Olive/Forest):** Natural, orgánico, wellness, unisex.
*   **Paleta C (Taupe/Gold):** Lujo clásico, sofisticado, maduro.
*   **Paleta D (Muted Terracotta):** Cálido, dermatológico, moderno.

**Reglas de Uso:**
1.  **Máximo 2 acentos:** Uno primario y uno de soporte (más claro o más oscuro del mismo tono).
2.  **Botones Primarios:** Fondo sólido del color de acento.
3.  **Iconografía:** Líneas finas en color de acento.
4.  **Texto destacado:** Solo subtítulos pequeños o itálicas, nunca bloques de texto grandes en color.

---

## 4. Sistema Tipográfico

La tipografía es el 50% del diseño en este nicho.

### 4.1 Heading Fonts (La Voz)
Debe ser **Serif** (con remates) o una **Display** muy refinada.
*   *Estilo:* Editorial, Vogue, Harper's Bazaar.
*   *Opciones Recomendadas (Google Fonts):* `Cormorant Garamond`, `Playfair Display`, `Tenor Sans` (Sans humanista), `Cinzel` (solo para muy lujo).
*   *Sizing:*
    *   **Desktop H1:** 3.5rem - 5rem (Grande, impactante).
    *   **Mobile H1:** 2.5rem (Legible pero prominente).
    *   **Letter-spacing:** Ligeramente negativo (-0.02em) para títulos grandes Serif hace que se vea más unido y elegante.

### 4.2 Body Fonts (La Funcionalidad)
Debe ser **Sans-Serif** geométrica o humanista.
*   *Estilo:* Limpio, moderno, invisible.
*   *Opciones Recomendadas:* `DM Sans`, `Inter`, `Lato`, `Manrope`.
*   *Sizing:* 16px (1rem) base. Nunca menos de 14px.
*   *Line-height:* Generoso (1.5 a 1.7). El texto apretado se siente barato y ansioso.

### 4.3 Script/Accent Fonts (El Detalle)
Opcional. Uso exclusivo para palabras sueltas ("The Experience", "Our Promise") o firmas.
*   *Opciones:* `Pinyon Script`, `Monsieur La Doulaise`.
*   *Regla:* Nunca usar para información crítica.

### 4.4 Jerarquía Visual
1.  **Eyebrow:** Texto pequeño sobre el título, en mayúsculas, tracking amplio (ej. "BIENVENIDOS").
2.  **Headline:** Serif, grande.
3.  **Subheadline:** Sans-serif, color gris medio, tamaño medio.
4.  **Body:** Sans-serif, gris oscuro.

---

## 5. Imaginería y Activos Visuales

Las imágenes hacen o deshacen la plantilla.

### 5.1 Estilo de Fotografía
*   **Luz:** Luz natural, suave, difusa. Evitar flash directo o sombras duras.
*   **Sujetos:** Piel real con textura (poros visibles), no muñecas de cera. Diversidad de edades y etnias. Expresiones de calma, ojos cerrados o mirando al horizonte, sonrisas suaves.
*   **Interiores:** Espacios ordenados, plantas, texturas de mármol, lino, madera.
*   **Tratamiento de Color:** Ligeramente desaturado o cálido. Nunca sobresaturado.

### 5.2 Formatos y Ratios
*   **Hero:** 16:9 o Fullscreen. Videos en loop lento (slow motion) son preferibles a fotos estáticas.
*   **Retratos (Staff):** 3:4 (Vertical) o 1:1 (Cuadrado). Fondo uniforme.
*   **Servicios:** 3:2 (Horizontal estándar) o 4:5 (Vertical editorial).
*   **Galería Before/After:** Estrictamente consistentes. Misma iluminación, mismo ángulo. Si el cliente no tiene buenas fotos, usar placeholder estilizado.

### 5.3 Overlays
*   Si hay texto sobre imagen, usar un overlay negro o crema al 10-20% de opacidad.
*   Preferiblemente, usar layouts donde el texto no pise la cara de la persona.

---

## 6. Estructura Core: HOME PAGE

La Homepage es un viaje narrativo.

### Sección 1: Hero (Impacto)
*   **Layout:** Altura completa del navegador (`100vh`).
*   **Fondo:** Video slow-motion (mujer tocándose la cara, hojas moviéndose, agua) o imagen estática cinemática.
*   **Contenido:**
    *   Headline: Máx 6-8 palabras. (ej. "Redefining Natural Beauty in Miami").
    *   Subheadline: Máx 2 líneas.
    *   CTA Principal: "Book Consultation".
    *   CTA Secundario (Opcional): "View Treatments" (Link ancla).
*   **Vibe:** Inmersivo. Sin distracciones. Header transparente que se vuelve sólido al hacer scroll.

### Sección 2: Intro / Filosofía (Conexión)
*   **Layout:** Columna central estrecha o división 50/50 (Texto / Imagen decorativa).
*   **Propósito:** Humanizar la clínica. "¿Por qué existimos?".
*   **Tipografía:** A menudo una letra capital o una frase en cursiva decorativa.

### Sección 3: Grid de Servicios Destacados (Navegación)
*   **Layout:** Grid de 3 columnas o Slider horizontal (Carrousel) en móvil.
*   **Componente:** "Service Card".
    *   Imagen (ratio 3:4).
    *   Título elegante (Serif).
    *   Breve descripción (1 línea).
    *   Link "Learn More".
*   **Hover:** La imagen hace un zoom suave (scale 1.05).

### Sección 4: The Experience / About (Credibilidad)
*   **Layout:** Asimétrico. Imagen grande del doctor/dueño a la izquierda, texto a la derecha (o viceversa).
*   **Contenido:** Credenciales médicas, años de experiencia, enfoque personalizado.
*   **Visual:** Firma manuscrita del doctor al final del texto.

### Sección 5: Social Proof (Confianza)
*   **Layout:** Slider minimalista.
*   **Contenido:** Testimonios cortos. Logos de prensa ("As seen in Vogue, Elle") en escala de grises para no ensuciar el diseño.

### Sección 6: Alternating Features (Educación/Venta)
*   **Layout:** Zig-Zag (Imagen Izq/Texto Der -> Texto Izq/Imagen Der).
*   **Uso:** Destacar tratamientos estrella (ej. Botox, Hydrafacial).
*   **Fondo:** Usar el color "Neutro Secundario" para diferenciar esta sección.

### Sección 7: Instagram / Gallery (Aspiracional)
*   **Layout:** Grid de imágenes cuadradas sin márgenes o con márgenes anchos blancos.
*   **Propósito:** Mostrar resultados reales y estilo de vida.

### Sección 8: Footer (Utilidad)
*   **Layout:** 4 Columnas.
    1.  Logo + Tagline.
    2.  Quick Links (Servicios).
    3.  Legal / Info.
    4.  Contacto + Horarios + Redes Sociales.
*   **Newsletter:** Input de email muy minimalista (solo una línea inferior).

---

## 7. Estructura: PÁGINAS DE SERVICIO (Template Reutilizable)

Diseñado para SEO y conversión.

1.  **Service Hero:** Altura media (50-60vh). Título del servicio centrado. Imagen de fondo sutil.
2.  **Overview:** ¿Qué es? ¿Para quién es? (Layout: Texto simple).
3.  **Benefits Grid:** 3-4 iconos minimalistas o bullet points con los beneficios clave.
4.  **The Process:** Acordeón o Timeline vertical. (Paso 1: Consulta, Paso 2: Tratamiento, Paso 3: Resultados).
5.  **FAQs Específicas:** Acordeón (Collapse). Preguntas sobre dolor, tiempo de recuperación, duración.
6.  **Pricing (Opcional):** Tabla simple o "Starting at $XXX".
7.  **CTA Block:** Fondo de color de acento. "Ready to glow? Book [Service Name]".

---

## 8. Biblioteca de Componentes (Design Tokens)

### 8.1 Botones
*   **Primary:** Fondo sólido (Acento), Texto blanco/claro. Border-radius: Pill (completamente redondo) o Soft Square (4px radius). Padding generoso horizontalmente. Text-transform: Uppercase con tracking amplio.
*   **Secondary:** Borde fino (1px) color Acento. Fondo transparente.
*   **Link/Text:** Sin fondo, subrayado fino que aparece o desaparece al hover.

### 8.2 Cards (Tarjetas)
*   **Estilo:** Minimalista. Sin bordes visibles usualmente, o borde muy gris claro (#E5E5E5).
*   **Sombra:** `box-shadow: 0 4px 20px rgba(0,0,0,0.05)` (Muy difusa, casi imperceptible).
*   **Contenido:** Imagen arriba, texto abajo con padding generoso (30px).

### 8.3 Formularios
*   **Inputs:** Solo línea inferior (border-bottom) o caja con fondo gris muy pálido (#F9F9F9). Sin bordes negros.
*   **Focus:** El color de la línea cambia al color de Acento suavemente.
*   **Labels:** Pequeños, uppercase, tracking amplio.

---

## 9. UX & Interacciones (Micro-interacciones)

*   **Scroll Reveal:** Los elementos no están estáticos. Aparecen suavemente (Fade Up) a medida que el usuario baja. Duración: 0.8s, Easing: ease-out.
*   **Parallax Suave:** En las imágenes de fondo de secciones, un movimiento vertical muy sutil (10-15%) para dar profundidad.
*   **Cursor (Opcional):** Cursor personalizado (círculo fino) que se agranda al pasar sobre links. (Solo desktop).
*   **Mobile:**
    *   El menú "Hamburguesa" debe ser elegante, no predeterminado. Al abrirse, cubre toda la pantalla con fondo neutro y tipografía grande.
    *   Los botones deben tener altura mínima de 44px (touch target).
    *   No usar hover effects en móvil.

---

## 10. Reglas de Modularidad y Escalado

Para que el desarrollador pueda replicar esto en 20 clínicas distintas:

1.  **Variables CSS (Custom Properties):**
    *   Definir `--color-primary`, `--color-accent`, `--font-heading`, `--font-body` en la raíz.
    *   Al cambiar estos 4 valores, el sitio debe cambiar su identidad completamente sin romper el layout.
2.  **Componentes "Agnósticos":**
    *   Los componentes no deben tener contenido "hardcoded".
    *   Deben adaptarse si el texto es corto o largo (usar Flexbox/Grid con `min-height` en lugar de `height` fijo).
3.  **Imágenes como background:** Siempre usar `object-fit: cover` y `background-position: center` para que, sin importar la foto que envíe el cliente, el layout no se rompa.

---

## 11. Notas Finales para el Equipo

Este documento es una base, no una jaula. El 80% del trabajo (estructura, espaciado, UX) ya está decidido aquí para garantizar calidad. El 20% restante (selección de fotos, ajuste fino de tipografía y colores, copywriting) es donde inyectamos el alma específica de cada cliente.

**Prioridad Suprema:** Mantener el "aire". Si dudas, añade más padding. El lujo es espacio.

