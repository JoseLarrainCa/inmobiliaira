# 🎥 Guía: Videos de Fondo para Sitio Inmobiliario

## 📍 Dónde Conseguir Videos Gratuitos

### 1. **Pexels Videos** (Recomendado)
- **URL**: https://www.pexels.com/videos/
- **Licencia**: Gratis, sin atribución requerida
- **Calidad**: Hasta 4K
- **Búsquedas recomendadas**:
  - "luxury home"
  - "modern house"
  - "real estate"
  - "apartment interior"
  - "casa moderna"
  - "departamento lujo"

**Cómo descargar:**
1. Busca el video que te guste
2. Click en "Download" → Selecciona "Full HD 1920x1080"
3. Guarda el archivo `.mp4`

### 2. **Coverr** (Actualmente en uso)
- **URL**: https://coverr.co/
- **Licencia**: Gratis para uso comercial
- **Calidad**: 1080p
- **Especialidad**: Videos cortos (7-15 segundos) perfectos para loops

**Videos recomendados de Coverr:**
```
https://cdn.coverr.co/videos/coverr-modern-house-tour-9142/1080p.mp4
https://cdn.coverr.co/videos/coverr-luxury-apartment-interior-8240/1080p.mp4
https://cdn.coverr.co/videos/coverr-real-estate-drone-view-8239/1080p.mp4
```

### 3. **Pixabay Videos**
- **URL**: https://pixabay.com/videos/
- **Licencia**: Gratis, sin atribución
- **Calidad**: Hasta 4K
- **Búsquedas**: "house", "apartment", "real estate"

### 4. **Videvo**
- **URL**: https://www.videvo.net/
- **Licencia**: Mixta (algunos requieren atribución)
- **Calidad**: Variable
- **Nota**: Verifica la licencia de cada video

---

## 🎬 Cómo Implementar Videos

### Opción A: Video desde URL (Actual)

**Ventajas:**
- No ocupa espacio en tu servidor
- Fácil de cambiar
- CDN optimizado

**Código actual en `app/page.tsx`:**

```typescript
<video
  className="hero-video"
  autoPlay
  loop
  muted
  playsInline
  poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
>
  <source
    src="https://cdn.coverr.co/videos/coverr-modern-house-tour-9142/1080p.mp4"
    type="video/mp4"
  />
</video>
```

### Opción B: Video Local (Descargado)

**Ventajas:**
- Mayor control
- No depende de servicios externos
- Mejor rendimiento si está optimizado

**Pasos:**

1. **Descarga el video** de Pexels/Coverr

2. **Crea la carpeta `public/videos`** en tu proyecto:
   ```
   base-inmobiliaria/
   ├── public/
   │   └── videos/
   │       └── hero-background.mp4
   ```

3. **Coloca el video** en `public/videos/hero-background.mp4`

4. **Actualiza el código** en `app/page.tsx`:

```typescript
<video
  className="hero-video"
  autoPlay
  loop
  muted
  playsInline
  poster="/images/hero-fallback.jpg"
>
  <source src="/videos/hero-background.mp4" type="video/mp4" />
  Tu navegador no soporta videos HTML5.
</video>
```

---

## ⚙️ Optimización de Videos

### Recomendaciones Técnicas:

1. **Duración**: 8-15 segundos (para loop perfecto)
2. **Resolución**: 1920x1080 (Full HD)
3. **Peso**: Máximo 5-10 MB
4. **Formato**: MP4 (H.264)
5. **FPS**: 24-30 fps

### Comprimir Videos (Si son muy pesados):

**Opción 1: HandBrake (Gratis)**
- Descarga: https://handbrake.fr/
- Preset: "Web" → "Gmail Large 3 Minutes 720p30"
- Ajusta calidad a 22-24

**Opción 2: Online (CloudConvert)**
- URL: https://cloudconvert.com/mp4-converter
- Ajusta resolución a 1920x1080
- Bitrate: 2-3 Mbps

**Opción 3: FFmpeg (Línea de comandos)**
```bash
ffmpeg -i input.mp4 -vcodec h264 -acodec aac -b:v 2M -s 1920x1080 output.mp4
```

---

## 🎨 Personalización Adicional

### Cambiar el Overlay (Oscurecimiento)

En `app/page.tsx`, busca `.hero-overlay` (línea ~405):

```css
.hero-overlay {
  position: absolute;
  inset: 0;
  /* Ajusta estos valores para más/menos oscuro */
  background: linear-gradient(
    to bottom, 
    rgba(0, 0, 0, 0.4),  /* Arriba: 40% negro */
    rgba(0, 0, 0, 0.6)   /* Abajo: 60% negro */
  );
  z-index: 1;
}
```

**Ejemplos:**
- Más claro: `rgba(0, 0, 0, 0.2)` a `rgba(0, 0, 0, 0.4)`
- Más oscuro: `rgba(0, 0, 0, 0.6)` a `rgba(0, 0, 0, 0.8)`
- Sin gradiente: `background: rgba(0, 0, 0, 0.5);`

### Agregar Efecto de Zoom

```css
.hero-video {
  /* ... código existente ... */
  animation: slowZoom 30s ease-in-out infinite alternate;
}

@keyframes slowZoom {
  from {
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    transform: translate(-50%, -50%) scale(1.1);
  }
}
```

---

## 📱 Consideraciones Móviles

### Videos en Dispositivos Móviles:

El atributo `playsInline` ya está configurado para que funcione en iOS.

### Fallback para Conexiones Lentas:

El atributo `poster` muestra una imagen mientras carga el video:

```typescript
poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
```

Puedes cambiarlo por una imagen local:
```typescript
poster="/images/hero-poster.jpg"
```

---

## 🔍 Videos Específicos Recomendados

### Para Inmobiliaria Chilena (Estilo FTM):

1. **Casa Moderna Exterior**
   - Pexels: Busca "modern house exterior"
   - ID recomendado: 3773 (casa blanca moderna)

2. **Interior Luminoso**
   - Pexels: Busca "bright apartment interior"
   - Muestra espacios amplios y luminosos

3. **Vista Aérea de Barrio**
   - Pexels: Busca "neighborhood drone"
   - Perfecto para mostrar ubicaciones premium

### Búsquedas en Español:
- "casa moderna chile"
- "departamento santiago"
- "condominio lujo"

---

## 🚀 Cambio Rápido de Video

Para cambiar el video actual, solo modifica la URL en la línea 195 de `app/page.tsx`:

```typescript
<source
  src="TU_NUEVA_URL_AQUI"
  type="video/mp4"
/>
```

**Ejemplo con video de Pexels:**
```typescript
<source
  src="https://player.vimeo.com/external/371433846.hd.mp4"
  type="video/mp4"
/>
```

---

## ❓ Solución de Problemas

### El video no se reproduce:
1. Verifica que la URL sea accesible
2. Comprueba la consola del navegador (F12)
3. Asegúrate de que el formato sea MP4
4. Verifica que el video tenga los atributos `muted` y `autoPlay`

### El video se ve pixelado:
1. Usa resolución mínima 1920x1080
2. Aumenta el bitrate al comprimir
3. Descarga la versión de mayor calidad

### El video pesa mucho:
1. Comprime con HandBrake o FFmpeg
2. Reduce la duración a 10-12 segundos
3. Usa 30fps en lugar de 60fps

---

## 📞 Contacto

Si necesitas ayuda adicional con los videos, consulta la documentación de Next.js sobre optimización de medios:
https://nextjs.org/docs/app/building-your-application/optimizing/videos

