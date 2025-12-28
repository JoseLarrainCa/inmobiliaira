# InmoChile - Sitio Inmobiliario Premium

Sitio web inmobiliario profesional construido con **Next.js 14**, **TypeScript** y **Tailwind CSS**, basado en las mejores prácticas de la industria y optimizado para SEO.

## 🚀 Características Implementadas

### ✅ Páginas Principales

1. **Home (/)** - Página de inicio completa con:
   - Hero section con imagen de fondo
   - Propiedades destacadas (grid responsive)
   - Exploración por comunidades
   - Sección dual (Compradores/Vendedores)
   - Métricas de resultados
   - CTA final

2. **Marketplace (/propiedades)** - Sistema de búsqueda avanzado:
   - Filtros interactivos (operación, tipo, comuna, precio, dormitorios)
   - Grid responsive de propiedades
   - Contador de resultados en tiempo real
   - Estado vacío cuando no hay resultados
   - Sidebar sticky con filtros

3. **Página Individual de Propiedad (/propiedades/[slug])**:
   - Galería de imágenes profesional
   - Especificaciones detalladas
   - Descripción completa
   - Características y amenities
   - Formulario de contacto sticky
   - Información del agente
   - Propiedades relacionadas

### 🎨 Sistema de Diseño

- **Colores**: Paleta profesional verde/dorado
- **Tipografía**: Playfair Display (headings) + Inter (body)
- **Componentes**: Button, PropertyCard, Navbar, Footer
- **Responsive**: Mobile-first, optimizado para todos los dispositivos
- **Animaciones**: Sutiles y profesionales (hover, fade-in)

### 📊 Datos de Ejemplo

- 6 propiedades mock con datos completos
- Imágenes de alta calidad (Unsplash)
- Información de agentes
- Características detalladas

## 🛠️ Tecnologías

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS + CSS Modules
- **Imágenes**: Next.js Image (optimización automática)
- **Fuentes**: Google Fonts (Inter, Playfair Display)

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Abrir en el navegador
# http://localhost:3000
```

## 🧼 Si en Windows/OneDrive el refresh se “queda pegado”

En algunos entornos con carpetas sincronizadas (por ejemplo OneDrive), el watcher puede perder eventos y parecer que el navegador “no refleja” cambios aun recargando.

- Prueba primero **Ctrl+F5** (hard refresh).
- Si persiste, inicia el dev server con polling:

```powershell
$env:WATCHPACK_POLLING="true"; npm run dev
```

## 🏗️ Estructura del Proyecto

```
base-inmobiliaria/
├── app/
│   ├── layout.tsx              # Layout principal con Navbar y Footer
│   ├── page.tsx                # Home page
│   ├── globals.css             # Estilos globales y variables
│   └── propiedades/
│       ├── page.tsx            # Marketplace
│       └── [slug]/
│           └── page.tsx        # Página individual
├── components/
│   ├── Button.tsx              # Componente de botón reutilizable
│   ├── PropertyCard.tsx        # Card de propiedad
│   ├── Navbar.tsx              # Navegación principal
│   └── Footer.tsx              # Footer global
├── types/
│   └── property.ts             # Tipos TypeScript
├── data/
│   └── properties.ts           # Datos mock de propiedades
└── PLANTILLA-SITIO-INMOBILIARIO-CHILE.md  # Documento maestro
```

## 🎯 Características Clave

### SEO Optimizado
- Meta tags dinámicos
- URLs semánticas
- Estructura HTML semántica
- Alt text en todas las imágenes
- Schema markup preparado

### Performance
- Next.js Image optimization
- Lazy loading
- CSS optimizado
- Fuentes optimizadas con `display: swap`

### UX Premium
- Navegación intuitiva
- Filtros en tiempo real
- Feedback visual inmediato
- Formularios accesibles
- Responsive design

## 🔧 Próximos Pasos

### Funcionalidades Pendientes
- [ ] Integración con CMS/Backend
- [ ] Sistema de autenticación
- [ ] Panel de administración
- [ ] Búsqueda por mapa
- [ ] Comparador de propiedades
- [ ] Sistema de favoritos
- [ ] Chat en vivo
- [ ] Tour virtual 360°
- [ ] Calculadora de crédito funcional
- [ ] Blog con CMS

### Optimizaciones
- [ ] Implementar ISR (Incremental Static Regeneration)
- [ ] Agregar Schema markup completo
- [ ] Optimizar Core Web Vitals
- [ ] Implementar PWA
- [ ] Agregar Analytics
- [ ] Configurar Sitemap
- [ ] Implementar i18n

## 📱 Páginas Adicionales Sugeridas

- `/comunidades` - Landing por zonas
- `/comunidades/[zona]` - Página específica por zona
- `/comprar` - Guía del comprador
- `/vender` - Guía del vendedor + tasación
- `/sobre-nosotros` - Historia y equipo
- `/testimonios` - Casos de éxito
- `/blog` - Artículos SEO
- `/blog/[slug]` - Artículo individual
- `/contacto` - Formulario de contacto

## 🎨 Personalización

### Cambiar Colores

Edita `app/globals.css`:

```css
:root {
  --color-primary: #1a3c34;      /* Verde principal */
  --color-secondary: #d4b896;    /* Dorado/Arena */
  --color-accent: #1a3c34;       /* Color de CTA */
}
```

### Cambiar Fuentes

Edita `app/layout.tsx`:

```typescript
import { Inter, Playfair_Display } from "next/font/google";
```

### Agregar Propiedades

Edita `data/properties.ts` y agrega objetos al array `mockProperties`.

## 📖 Documentación

El archivo `PLANTILLA-SITIO-INMOBILIARIO-CHILE.md` contiene:
- Arquitectura completa del sitio
- Sistema de diseño detallado
- Guías de SEO
- Mejores prácticas
- Variables y configuración
- Checklist de implementación

## 🌐 Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Otros Servicios
- Netlify
- AWS Amplify
- Railway
- Render

## 📄 Licencia

Este proyecto es una plantilla de código abierto para uso educativo y comercial.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Para preguntas o soporte, contacta a través de:
- Email: contacto@inmochile.cl
- GitHub Issues

---

**Desarrollado con ❤️ siguiendo las mejores prácticas de la industria inmobiliaria digital.**
