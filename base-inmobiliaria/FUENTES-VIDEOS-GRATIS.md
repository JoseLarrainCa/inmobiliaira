# 🎥 Fuentes de Videos Gratuitos para el Hero

## Mejores Sitios para Videos de Fondo Gratuitos

### 1. **Coverr** ⭐ (Recomendado)
**URL:** https://coverr.co/

**Características:**
- ✅ Videos HD gratuitos
- ✅ Sin necesidad de atribución
- ✅ Categorías específicas (real estate, architecture, etc.)
- ✅ Descarga directa o embed
- ✅ Optimizados para web

**Cómo usar:**
1. Busca "real estate", "house", "luxury home"
2. Descarga el video MP4
3. Colócalo en `public/videos/hero-background.mp4`
4. O usa la URL directa del CDN

**Ejemplo de búsqueda:**
- "luxury house exterior"
- "modern architecture"
- "real estate background"
- "home exterior"

---

### 2. **Pexels Videos**
**URL:** https://www.pexels.com/videos/

**Características:**
- ✅ Biblioteca enorme de videos
- ✅ Gratis para uso comercial
- ✅ Sin atribución requerida
- ✅ Filtros avanzados (duración, resolución, orientación)
- ✅ Descarga en diferentes calidades

**Cómo usar:**
1. Busca "luxury home", "real estate", "modern house"
2. Filtra por: Horizontal, HD, 10-30 segundos
3. Descarga el MP4
4. Optimiza si es necesario

**Búsquedas recomendadas:**
- "luxury real estate"
- "modern house exterior"
- "architectural design"
- "home showcase"

---

### 3. **Pixabay Videos**
**URL:** https://pixabay.com/videos/

**Características:**
- ✅ Videos gratuitos sin copyright
- ✅ Sin atribución necesaria
- ✅ Filtros por resolución y duración
- ✅ Descarga directa
- ✅ Categorías bien organizadas

**Cómo usar:**
1. Busca "real estate", "luxury", "architecture"
2. Filtra por: HD, Horizontal, 10-30s
3. Descarga el video
4. Colócalo en tu proyecto

---

### 4. **Videvo**
**URL:** https://www.videvo.net/

**Características:**
- ✅ Videos gratuitos y premium
- ✅ Filtra por "Free" para solo gratuitos
- ✅ Varias categorías
- ✅ Algunos requieren atribución (revisa licencia)

**Nota:** Revisa siempre la licencia antes de usar.

---

### 5. **Mixkit**
**URL:** https://mixkit.co/free-stock-video/

**Características:**
- ✅ Videos gratuitos de alta calidad
- ✅ Sin atribución requerida
- ✅ Categorías específicas
- ✅ Descarga directa

**Búsquedas recomendadas:**
- "real estate"
- "architecture"
- "luxury"

---

## 🎯 Videos Específicos para Inmobiliaria

### Temas Recomendados:

1. **Exteriores de Casas**
   - Casas modernas
   - Arquitectura contemporánea
   - Fachadas elegantes
   - Entradas principales

2. **Interiores de Lujo**
   - Living rooms espaciosos
   - Cocinas modernas
   - Dormitorios elegantes
   - Espacios abiertos

3. **Aéreas**
   - Vistas aéreas de barrios
   - Casas desde arriba
   - Entornos residenciales

4. **Abstractos**
   - Movimientos suaves
   - Transiciones elegantes
   - Fondos minimalistas

---

## 📐 Especificaciones Técnicas Recomendadas

### Para Mejor Performance:

| Propiedad | Valor Ideal |
|-----------|-------------|
| **Formato** | MP4 (H.264) |
| **Resolución** | 1920x1080 (Full HD) |
| **Duración** | 10-30 segundos |
| **Tamaño** | Máximo 5MB |
| **Frame Rate** | 30fps |
| **Bitrate** | 2-5 Mbps |
| **Audio** | Sin audio (muted) |

---

## 🛠️ Cómo Optimizar Videos

### Opción 1: FFmpeg (Recomendado)

```bash
# Instalar FFmpeg (si no lo tienes)
# Windows: https://ffmpeg.org/download.html
# Mac: brew install ffmpeg
# Linux: sudo apt install ffmpeg

# Comando de optimización
ffmpeg -i input.mp4 \
  -vcodec h264 \
  -acodec aac \
  -strict -2 \
  -b:v 2M \
  -vf scale=1920:1080 \
  -r 30 \
  hero-background.mp4
```

### Opción 2: HandBrake (Interfaz Gráfica)

1. Descarga HandBrake: https://handbrake.fr/
2. Abre tu video
3. Preset: "Web - Gmail Large 3 Minutes 720p30"
4. Ajusta:
   - Video Codec: H.264
   - Quality: RF 23
   - Resolution: 1920x1080
   - FPS: 30
5. Exporta

### Opción 3: CloudConvert (Online)

**URL:** https://cloudconvert.com/mp4-converter

1. Sube tu video
2. Selecciona formato: MP4
3. Ajusta calidad: Medium/High
4. Convierte y descarga

---

## 📝 Cómo Agregar el Video al Proyecto

### Paso 1: Descargar el Video

Desde cualquier fuente mencionada arriba, descarga el video.

### Paso 2: Colocar en el Proyecto

```bash
# Crea la carpeta si no existe
mkdir -p public/videos

# Mueve el video ahí
mv ~/Downloads/video.mp4 public/videos/hero-background.mp4
```

### Paso 3: Actualizar el Código

Edita `app/page.tsx` y busca la línea del video:

```jsx
<source
  src="/videos/hero-background.mp4"  // ← Cambia esta ruta
  type="video/mp4"
/>
```

### Opción Alternativa: Usar URL Externa

Si prefieres usar un CDN o URL directa:

```jsx
<source
  src="https://cdn.coverr.co/videos/coverr-luxury-house-exterior-8238/1080p.mp4"
  type="video/mp4"
/>
```

---

## 🎬 Videos Recomendados de Coverr

### 1. Luxury House Exterior
**URL:** https://coverr.co/videos/luxury-house-exterior
- Perfecto para inmobiliaria
- Calidad profesional
- Duración: ~15 segundos

### 2. Modern Architecture
**URL:** https://coverr.co/videos/modern-architecture
- Estilo contemporáneo
- Ideal para propiedades modernas

### 3. Real Estate Background
Busca en Coverr: "real estate"
- Varias opciones disponibles
- Optimizados para web

---

## 🔍 Búsquedas Efectivas

### En Coverr:
```
"luxury house"
"real estate"
"modern home"
"architecture"
"house exterior"
```

### En Pexels:
```
"luxury real estate"
"modern house exterior"
"architectural design"
"home showcase"
"property"
```

### En Pixabay:
```
"real estate"
"luxury home"
"modern architecture"
"house"
```

---

## ⚡ Optimización Rápida con FFmpeg

### Script Automático (Bash)

Crea un archivo `optimize-video.sh`:

```bash
#!/bin/bash

INPUT=$1
OUTPUT="public/videos/hero-background.mp4"

ffmpeg -i "$INPUT" \
  -vcodec h264 \
  -acodec aac \
  -strict -2 \
  -b:v 2M \
  -vf scale=1920:1080 \
  -r 30 \
  -movflags +faststart \
  "$OUTPUT"

echo "✅ Video optimizado: $OUTPUT"
```

**Uso:**
```bash
chmod +x optimize-video.sh
./optimize-video.sh mi-video-original.mp4
```

---

## 📊 Comparación de Fuentes

| Fuente | Calidad | Cantidad | Atribución | Fácil de Usar |
|--------|---------|----------|------------|---------------|
| **Coverr** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | No | ⭐⭐⭐⭐⭐ |
| **Pexels** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | No | ⭐⭐⭐⭐⭐ |
| **Pixabay** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | No | ⭐⭐⭐⭐ |
| **Mixkit** | ⭐⭐⭐⭐ | ⭐⭐⭐ | No | ⭐⭐⭐⭐ |
| **Videvo** | ⭐⭐⭐ | ⭐⭐⭐⭐ | A veces | ⭐⭐⭐ |

---

## ✅ Checklist para Elegir un Video

- [ ] Resolución mínima: 1920x1080
- [ ] Duración: 10-30 segundos
- [ ] Tema relevante (real estate, arquitectura)
- [ ] Calidad profesional
- [ ] Sin personas identificables (si es necesario)
- [ ] Sin logos o marcas visibles
- [ ] Tamaño optimizado (< 5MB)
- [ ] Formato MP4 (H.264)

---

## 🎨 Tips para Elegir el Video Perfecto

### 1. Coherencia Visual
- Que coincida con el estilo de tu marca
- Colores que complementen tu paleta
- Estilo profesional y limpio

### 2. Movimiento Sutil
- Evita movimientos bruscos
- Prefiere movimientos lentos y suaves
- Cámara lenta funciona bien

### 3. Iluminación
- Prefiere luz natural
- Evita videos muy oscuros
- Contraste adecuado para texto

### 4. Contenido
- Sin distracciones
- Enfoque en arquitectura/propiedad
- Ambiente premium

---

## 🚀 Implementación Rápida

### Usar Video de Coverr (Actual)

El código ya está configurado con un video de Coverr. Para cambiarlo:

1. Ve a https://coverr.co/
2. Busca "luxury house"
3. Copia la URL del video
4. Reemplaza en `app/page.tsx`:

```jsx
<source
  src="[URL_COPIADA_DE_COVERR]"
  type="video/mp4"
/>
```

---

## 📞 Soporte

Si tienes problemas:
1. Verifica que el video sea MP4
2. Asegúrate de que tenga menos de 10MB
3. Prueba con diferentes resoluciones
4. Revisa la consola del navegador para errores

---

**Última actualización:** ${new Date().toLocaleDateString('es-CL')}

¡Encuentra el video perfecto para tu sitio! 🎬✨
