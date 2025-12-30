# Videos para el Sitio

## Video de Fondo del Hero

Coloca tu video de fondo aquí con el nombre `hero-background.mp4`.

### Especificaciones Recomendadas:

- **Formato**: MP4 (H.264)
- **Resolución**: 1920x1080 (Full HD) o superior
- **Duración**: 10-30 segundos (loop)
- **Tamaño**: Máximo 5MB (optimizado para web)
- **Frame rate**: 30fps
- **Sin audio**: El video se reproduce en mute

### Herramientas de Optimización:

- **HandBrake**: Para comprimir videos
- **FFmpeg**: Para conversión y optimización
- **CloudConvert**: Herramienta online

### Comando FFmpeg para Optimizar:

```bash
ffmpeg -i input.mp4 -vcodec h264 -acodec aac -strict -2 -b:v 2M -vf scale=1920:1080 hero-background.mp4
```

### Fuentes de Videos Gratuitos:

- **Coverr**: https://coverr.co/ (usado actualmente)
- **Pexels Videos**: https://www.pexels.com/videos/
- **Pixabay**: https://pixabay.com/videos/
- **Videvo**: https://www.videvo.net/

### Nota:

Actualmente el sitio usa un video de Coverr como placeholder. Reemplázalo con tu propio video para producción.



