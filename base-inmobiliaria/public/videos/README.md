# 📹 Videos del Sitio

Esta carpeta contiene los videos utilizados en el sitio web.

## Videos Actuales

### `hero-background.mp4`
- **Ubicación**: Sección Hero de la página principal
- **Resolución**: 4K (3840x2160)
- **FPS**: 30fps
- **Peso**: ~28 MB
- **Uso**: Video de fondo en la sección principal del home

## Cómo Usar

Los videos en esta carpeta están disponibles públicamente a través de la ruta `/videos/`.

Ejemplo en código:
```tsx
<video src="/videos/hero-background.mp4" />
```

## Optimización

Si necesitas optimizar el video (reducir tamaño), puedes usar:

### HandBrake (Recomendado)
1. Descarga: https://handbrake.fr/
2. Abre el video
3. Preset: "Web" → "Gmail Large 3 Minutes 720p30"
4. Ajusta resolución a 1920x1080 si 4K es muy pesado
5. Exporta

### FFmpeg (Línea de comandos)
```bash
ffmpeg -i hero-background.mp4 -vcodec h264 -acodec aac -b:v 2M -s 1920x1080 hero-background-optimized.mp4
```

## Reemplazar Videos

Para cambiar el video de fondo:
1. Coloca tu nuevo video en esta carpeta
2. Renómbralo a `hero-background.mp4` (o actualiza la referencia en `app/page.tsx`)
3. Reinicia el servidor de desarrollo

## Notas

- Los videos deben estar en formato MP4 (H.264) para máxima compatibilidad
- Mantén los videos bajo 10MB si es posible para mejor rendimiento
- Usa videos de 10-15 segundos para loops perfectos
