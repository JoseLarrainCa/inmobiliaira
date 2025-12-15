# 🚀 Guía Rápida - Base Estéticas

## ✅ Estado del Proyecto

El sitio web está **100% funcional** y listo para personalizar por cliente.

**Servidor de desarrollo activo:** http://localhost:3000

---

## 📋 Lo que está incluido

### ✅ Páginas Completas
- **Home** (`/`) - Con todas las secciones: Hero, Intro, Servicios, Features, Testimonios, Galería, CTA
- **Contacto** (`/contacto`) - Formulario funcional + información
- **Servicios dinámicos** (`/servicios/injectables`, `/servicios/faciales`)

### ✅ Componentes Reutilizables
- `Button` - 3 variantes (primary, secondary, ghost)
- `Card` - Para servicios y contenido
- `Input` - Formularios elegantes
- `Header` - Navegación con menú móvil
- `Footer` - 4 columnas con newsletter
- `ServiceTemplate` - Template completo para páginas de servicio
- `ScrollReveal` - 6 tipos de animaciones al hacer scroll ⭐ MEJORADO
- `ParallaxImage` - Efecto parallax en imágenes ⭐ NUEVO
- `SmoothScroll` - Scroll suave entre secciones

### ✅ Secciones
- `Hero` - Full screen con video/imagen
- `Intro` - Presentación de la clínica
- `ServicesGrid` - Grid de servicios
- `AlternatingFeatures` - Secciones zig-zag
- `Testimonials` - Slider de testimonios
- `Gallery` - Grid de imágenes
- `CTABlock` - Call to action

---

## 🎨 Personalización por Cliente

### 1️⃣ Cambiar Colores (5 minutos)

Edita `app/globals.css` líneas 4-6:

```css
@theme {
  --color-accent-primary: #D4A5A5;    /* Color principal */
  --color-accent-secondary: #E8D5D5;  /* Color secundario */
}
```

**Paletas pre-definidas:**
- **Blush/Rose:** `#D4A5A5` / `#E8D5D5` (Default)
- **Olive/Forest:** `#8B9B7E` / `#C4D1B8`
- **Taupe/Gold:** `#B8A491` / `#D4C4B0`
- **Terracotta:** `#C89F91` / `#E5CEC5`

### 2️⃣ Cambiar Imágenes (10 minutos)

Edita `lib/placeholders.ts` y reemplaza las URLs de Unsplash con las imágenes del cliente:

```typescript
export const placeholders = {
  hero: 'URL_DE_IMAGEN_HERO',
  services: {
    injectables: 'URL_SERVICIO_1',
    faciales: 'URL_SERVICIO_2',
    // ...
  }
}
```

### 3️⃣ Cambiar Contenido (15 minutos)

**Homepage:** Edita `app/page.tsx`
- Líneas 12-60: Servicios
- Líneas 62-80: Features destacados
- Líneas 82-105: Testimonios

**Información de contacto:** Edita `components/Footer.tsx`
- Líneas 50-60: Dirección, teléfono, horarios

**Logo:** Edita `components/Header.tsx` línea 36
- Reemplaza "Estética" con logo del cliente

### 4️⃣ Agregar Más Servicios (10 minutos)

Edita `app/servicios/[slug]/page.tsx` y agrega nuevos servicios al objeto `servicesData`:

```typescript
corporal: {
  heroImage: placeholders.services.corporal,
  title: 'Escultura Corporal',
  subtitle: 'CoolSculpting y contorno corporal',
  // ... resto de la configuración
}
```

---

## 🛠️ Comandos Principales

```bash
# Desarrollo
npm run dev          # Inicia servidor en http://localhost:3000

# Producción
npm run build        # Compila para producción
npm start            # Inicia servidor de producción

# Linting
npm run lint         # Verifica código
```

---

## 📱 Características Técnicas

### ✅ Performance
- Next.js 14 con App Router
- Imágenes optimizadas automáticamente
- Static Site Generation (SSG)
- Turbopack para builds rápidos

### ✅ SEO
- Metadata configurada
- Semantic HTML
- URLs limpias

### ✅ Accesibilidad
- ARIA labels
- Navegación por teclado
- Skip to main content
- Respeta `prefers-reduced-motion`

### ✅ Efectos Premium ⭐ NUEVO
- Scroll reveal elegante (estilo Aesthetics Montecito)
- Efecto parallax en imágenes
- Transiciones suaves de 1200ms
- Revelado progresivo de elementos
- 6 tipos de animaciones disponibles

### ✅ Responsive
- Mobile-first design
- Breakpoints: 768px (tablet), 1024px (desktop)
- Menú hamburguesa elegante en móvil

---

## 📂 Estructura de Archivos Clave

```
Base-esteticas/
├── app/
│   ├── page.tsx              ← EDITAR: Contenido del Home
│   ├── globals.css           ← EDITAR: Colores y estilos
│   ├── contacto/page.tsx     ← EDITAR: Info de contacto
│   └── servicios/[slug]/page.tsx ← EDITAR: Servicios
├── components/
│   ├── Header.tsx            ← EDITAR: Logo y navegación
│   ├── Footer.tsx            ← EDITAR: Info de contacto
│   └── sections/             ← Secciones reutilizables
├── lib/
│   └── placeholders.ts       ← EDITAR: URLs de imágenes
└── DESIGN_BLUEPRINT.md       ← Leer para entender el diseño
```

---

## 🎯 Workflow Recomendado para Nuevo Cliente

1. **Duplicar carpeta** del proyecto
2. **Cambiar colores** en `app/globals.css`
3. **Reemplazar imágenes** en `lib/placeholders.ts`
4. **Actualizar contenido** en `app/page.tsx`
5. **Cambiar info de contacto** en `components/Footer.tsx` y `app/contacto/page.tsx`
6. **Agregar/quitar servicios** según necesidad
7. **Probar en móvil y desktop**
8. **Deploy** a Vercel/Netlify

**Tiempo estimado:** 1-2 horas por cliente

---

## 🚀 Deploy a Producción

### Vercel (Recomendado - 2 minutos)

```bash
npm install -g vercel
vercel
```

Sigue las instrucciones en pantalla. Vercel detectará automáticamente Next.js.

### Netlify

1. Conecta el repositorio en Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`

---

## 📖 Documentación Completa

Lee [DESIGN_BLUEPRINT.md](./DESIGN_BLUEPRINT.md) para:
- Filosofía de diseño completa
- Sistema de colores detallado
- Guías de tipografía
- Mejores prácticas UX
- Referencias de inspiración

Lee [EFECTOS_SCROLL.md](./EFECTOS_SCROLL.md) para: ⭐ NUEVO
- Cómo funcionan los efectos de scroll premium
- Ejemplos de implementación
- Personalización de animaciones
- Troubleshooting

---

## 🆘 Solución de Problemas

### El sitio no compila
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Las imágenes no cargan
- Verifica que las URLs en `lib/placeholders.ts` sean válidas
- Asegúrate de que las imágenes sean accesibles públicamente

### Los colores no cambian
- Limpia el caché: `rm -rf .next`
- Reinicia el servidor: `npm run dev`

---

## 📞 Soporte

Para dudas técnicas o mejoras, contacta al equipo de desarrollo de la agencia.

---

## ✨ Próximos Pasos Sugeridos

- [ ] Integrar CMS (Sanity, Contentful, Strapi)
- [ ] Conectar formulario de contacto con backend
- [ ] Agregar Google Analytics
- [ ] Implementar sistema de reservas
- [ ] Agregar blog
- [ ] Integrar con redes sociales

---

**¡El sitio está listo para usar! 🎉**

