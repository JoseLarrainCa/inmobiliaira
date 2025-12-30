# Implementación: Video de Fondo y Navbar Dinámica

## ✅ Cambios Implementados

### 1. Navbar Dinámica con Scroll

La barra de navegación ahora tiene las siguientes características:

#### **Estado Inicial (Transparente)**
- Fondo completamente transparente
- Texto blanco para contraste con el video
- Sin sombra ni bordes

#### **Estado con Scroll (Opaca)**
- Fondo blanco sólido
- Texto en color primario (verde)
- Sombra sutil para profundidad
- Borde inferior

#### **Transición**
- Animación suave de 300ms
- Se activa al hacer scroll más de 50px

### 2. Video de Fondo en Hero

El Hero ahora incluye:

- Video de fondo en loop automático
- Reproducción silenciosa (muted)
- Optimizado para móviles (playsInline)
- Poster de respaldo mientras carga
- Overlay oscuro para legibilidad del texto

## 🎨 Características Técnicas

### Navbar (`components/Navbar.tsx`)

```typescript
// Estado de scroll
const [isScrolled, setIsScrolled] = useState(false);

// Event listener
useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

**Estilos dinámicos:**
- `position: fixed` - Siempre visible en la parte superior
- `background: ${isScrolled ? 'white' : 'transparent'}`
- `transition: all 0.3s ease-in-out`

### Hero con Video (`app/page.tsx`)

```jsx
<video
  className="hero-video"
  autoPlay
  loop
  muted
  playsInline
  poster="[imagen-de-respaldo]"
>
  <source src="[url-del-video]" type="video/mp4" />
</video>
```

**Estilos del video:**
- `position: absolute`
- `object-fit: cover` - Cubre todo el espacio
- `z-index: 0` - Detrás del contenido

## 📱 Responsive

### Desktop
- Video full HD (1920x1080)
- Navbar con todos los links visibles
- Transiciones suaves

### Mobile
- Video optimizado para pantallas pequeñas
- Menú hamburguesa
- Hero height: 80vh
- Texto reducido para mejor legibilidad

## 🎥 Cambiar el Video

### Opción 1: Video Local

1. Coloca tu video en `public/videos/hero-background.mp4`
2. Actualiza la ruta en `app/page.tsx`:

```jsx
<source
  src="/videos/hero-background.mp4"
  type="video/mp4"
/>
```

### Opción 2: Video Externo (CDN)

Usa un servicio como:
- **Coverr** (actual): https://coverr.co/
- **Pexels**: https://www.pexels.com/videos/
- **Cloudinary**: Para hosting propio

### Especificaciones Recomendadas

- **Formato**: MP4 (H.264)
- **Resolución**: 1920x1080 (Full HD)
- **Duración**: 10-30 segundos
- **Tamaño**: Máximo 5MB
- **Frame rate**: 30fps
- **Sin audio**

### Optimizar Video con FFmpeg

```bash
ffmpeg -i input.mp4 \
  -vcodec h264 \
  -acodec aac \
  -strict -2 \
  -b:v 2M \
  -vf scale=1920:1080 \
  hero-background.mp4
```

## 🎨 Personalización

### Cambiar el Umbral de Scroll

En `components/Navbar.tsx`, línea 14:

```typescript
if (window.scrollY > 50) { // Cambia 50 por el valor deseado
  setIsScrolled(true);
}
```

### Cambiar Colores de la Navbar

Los colores se toman de las variables CSS en `app/globals.css`:

```css
:root {
  --color-primary: #1a3c34;      /* Verde profundo */
  --color-secondary: #d4b896;    /* Dorado */
}
```

### Ajustar Overlay del Video

En `app/page.tsx`, busca `.hero-overlay`:

```css
background: linear-gradient(
  to bottom, 
  rgba(0, 0, 0, 0.4),  /* Opacidad superior */
  rgba(0, 0, 0, 0.6)   /* Opacidad inferior */
);
```

## 🚀 Rendimiento

### Optimizaciones Implementadas

1. **Video**:
   - Atributo `poster` para carga inicial rápida
   - Formato MP4 optimizado
   - Lazy loading implícito del navegador

2. **Navbar**:
   - Event listener limpiado en unmount
   - Transiciones CSS (GPU accelerated)
   - Estado mínimo (solo isScrolled)

3. **Responsive**:
   - Media queries para ajustar video en móviles
   - Menú colapsable en pantallas pequeñas

## 🐛 Troubleshooting

### El video no se reproduce en móviles

**Solución**: Asegúrate de tener los atributos:
```jsx
autoPlay
muted
playsInline  // ← Crítico para iOS
```

### La navbar no cambia de color

**Verificar**:
1. Que el componente tenga `'use client'` al inicio
2. Que el scroll sea mayor a 50px
3. Que las variables CSS estén definidas

### El video se ve pixelado

**Solución**:
- Usa un video de mayor resolución (1920x1080 mínimo)
- Optimiza con FFmpeg manteniendo calidad
- Considera usar un CDN con compresión adaptativa

### Performance lento

**Solución**:
- Reduce el tamaño del video (máx 5MB)
- Usa formato WebM además de MP4
- Considera usar imagen estática en móviles

## 📊 Métricas de Éxito

### Antes
- Navbar estática con fondo blanco
- Hero con imagen estática
- Experiencia básica

### Después
- ✅ Navbar dinámica y elegante
- ✅ Video de fondo cinematográfico
- ✅ Transiciones suaves
- ✅ Experiencia premium
- ✅ Inspirado en sitios de lujo (Hux Realty Group)

## 🔗 Referencias

- **Inspiración**: Hux Realty Group (huxrealty.ca)
- **Videos**: Coverr.co
- **Documentación**: Next.js Image & Video Optimization

---

**Implementado el**: ${new Date().toLocaleDateString('es-CL')}
**Versión**: 1.0



