# 🚀 Guía Rápida - Video Hero y Navbar Dinámica

## ¿Qué se implementó?

### 1. 🎬 Video de Fondo en Hero
- Video cinematográfico que se reproduce en loop
- Overlay oscuro para mejor legibilidad
- Optimizado para móviles

### 2. 📱 Navbar Dinámica
- **Transparente** al inicio (sobre el video)
- **Blanca con sombra** al hacer scroll
- Transición suave de 300ms

---

## 🎯 Cómo Probar

```bash
# 1. Iniciar servidor
npm run dev

# 2. Abrir navegador
http://localhost:3000

# 3. Verificar:
# - Navbar transparente al inicio
# - Navbar blanca al hacer scroll
# - Video reproduciéndose en el fondo
```

---

## 🎥 Cambiar el Video

### Opción 1: Video Local

1. Coloca tu video en: `public/videos/hero-background.mp4`
2. Edita `app/page.tsx` línea ~56:

```jsx
<source src="/videos/hero-background.mp4" type="video/mp4" />
```

### Opción 2: Video de Internet

Usa la URL directa:

```jsx
<source src="https://tu-cdn.com/video.mp4" type="video/mp4" />
```

**Fuentes gratuitas:**
- https://coverr.co/
- https://www.pexels.com/videos/
- https://pixabay.com/videos/

---

## ⚙️ Personalización Rápida

### Cambiar el umbral de scroll

`components/Navbar.tsx` línea ~14:

```typescript
if (window.scrollY > 50) { // Cambia 50 por otro valor
  setIsScrolled(true);
}
```

### Cambiar colores de la navbar

`app/globals.css`:

```css
:root {
  --color-primary: #1a3c34;    /* Color cuando hace scroll */
  --color-secondary: #d4b896;  /* Color hover transparente */
}
```

### Ajustar opacidad del overlay

`app/page.tsx`, busca `.hero-overlay`:

```css
background: linear-gradient(
  to bottom, 
  rgba(0, 0, 0, 0.4),  /* Más bajo = más claro */
  rgba(0, 0, 0, 0.6)   /* Más alto = más oscuro */
);
```

---

## 📋 Archivos Modificados

- ✅ `components/Navbar.tsx` - Navbar dinámica
- ✅ `app/page.tsx` - Video en Hero
- ✅ `public/videos/README.md` - Guía de videos
- ✅ `IMPLEMENTACION-VIDEO-NAVBAR.md` - Documentación técnica
- ✅ `CAMBIOS-IMPLEMENTADOS.md` - Resumen detallado

---

## 🐛 Problemas Comunes

### El video no se reproduce en iPhone

**Solución:** Asegúrate de tener `playsInline`:

```jsx
<video autoPlay loop muted playsInline>
```

### La navbar no cambia de color

**Verificar:**
1. Que hayas hecho scroll más de 50px
2. Que el archivo tenga `'use client'` al inicio
3. Que las variables CSS estén definidas

### El video se ve lento o pixelado

**Solución:**
- Usa un video optimizado (máx 5MB)
- Resolución 1920x1080
- Formato MP4 (H.264)

---

## 📱 Responsive

Todo funciona automáticamente en:
- ✅ Desktop (1920px+)
- ✅ Laptop (1024px+)
- ✅ Tablet (768px+)
- ✅ Mobile (< 768px)

---

## 🎨 Inspiración

Basado en sitios de lujo como:
- **Hux Realty Group** (huxrealty.ca)
- Kumara Wilcoxon
- Chris Cortazzo
- Calcagno & Hamilton

---

## 📚 Documentación Completa

Para más detalles, consulta:
- `IMPLEMENTACION-VIDEO-NAVBAR.md` - Guía técnica completa
- `CAMBIOS-IMPLEMENTADOS.md` - Resumen de cambios

---

## ✅ Todo Listo!

El sitio ahora tiene:
- ✨ Video de fondo profesional
- 🎯 Navbar dinámica elegante
- 📱 Responsive en todos los dispositivos
- 🚀 Optimizado para performance

**¡Disfruta tu nuevo sitio premium!** 🏡✨



