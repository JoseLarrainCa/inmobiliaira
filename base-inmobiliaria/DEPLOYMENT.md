# 🚀 Guía de Deployment - InmoChile

## Opciones de Hosting

### 1. Vercel (Recomendado) ⭐

**Por qué Vercel:**
- Creadores de Next.js
- Deploy automático desde Git
- SSL gratis
- CDN global
- Preview deployments
- Analytics incluido
- **Plan gratuito** generoso

#### Pasos:

1. **Crear cuenta en Vercel**
   ```
   https://vercel.com/signup
   ```

2. **Instalar Vercel CLI**
   ```bash
   npm i -g vercel
   ```

3. **Login**
   ```bash
   vercel login
   ```

4. **Deploy**
   ```bash
   vercel
   ```

5. **Deploy a producción**
   ```bash
   vercel --prod
   ```

#### Configuración Recomendada:
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

#### Variables de Entorno:
En el dashboard de Vercel → Settings → Environment Variables

```
NEXT_PUBLIC_SITE_NAME=InmoChile
NEXT_PUBLIC_SITE_URL=https://inmochile.cl
NEXT_PUBLIC_CONTACT_EMAIL=contacto@inmochile.cl
```

---

### 2. Netlify

**Ventajas:**
- Fácil de usar
- Forms nativos
- Functions serverless
- SSL gratis

#### Pasos:

1. **Crear cuenta**
   ```
   https://app.netlify.com/signup
   ```

2. **Conectar repositorio Git**
   - Autorizar GitHub/GitLab/Bitbucket
   - Seleccionar repositorio

3. **Configurar build**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **Deploy**
   - Automático en cada push

#### netlify.toml
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

### 3. Railway

**Ventajas:**
- Deploy desde GitHub
- Base de datos incluida
- $5/mes plan

#### Pasos:

1. **Crear cuenta**
   ```
   https://railway.app
   ```

2. **New Project → Deploy from GitHub**

3. **Configurar**
   - Seleccionar repositorio
   - Railway detecta Next.js automáticamente

4. **Variables de entorno**
   - Settings → Variables

---

### 4. AWS Amplify

**Ventajas:**
- Infraestructura AWS
- Escalable
- Integración con otros servicios AWS

#### Pasos:

1. **Console AWS → Amplify**

2. **New App → Host web app**

3. **Conectar Git**

4. **Build settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

---

## Pre-Deploy Checklist

### ✅ Antes de hacer deploy:

1. **Verificar que todo funciona localmente**
   ```bash
   npm run build
   npm run start
   ```

2. **Actualizar metadata**
   - `app/layout.tsx` → title, description
   - Cambiar "InmoChile" por nombre real

3. **Configurar variables de entorno**
   - Crear archivo `.env.local`
   - Copiar a plataforma de hosting

4. **Optimizar imágenes**
   - Usar WebP cuando sea posible
   - Comprimir imágenes grandes

5. **Verificar enlaces**
   - Todos los links internos funcionan
   - No hay links rotos

6. **SEO básico**
   - Meta descriptions únicas
   - Titles descriptivos
   - Alt text en imágenes

7. **Performance**
   ```bash
   npm run build
   # Verificar que no hay errores
   ```

---

## Configuración de Dominio

### 1. Comprar Dominio

Opciones:
- **GoDaddy** (Chile)
- **NIC Chile** (.cl)
- **Namecheap**
- **Google Domains**

### 2. Configurar DNS

#### En Vercel:

1. **Vercel Dashboard → Settings → Domains**
2. **Add Domain**: `inmochile.cl`
3. **Copiar nameservers**:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```
4. **En tu registrador de dominios**:
   - Cambiar nameservers
   - Esperar propagación (24-48h)

#### Alternativa (A Records):

```
Type: A
Name: @
Value: [IP de Vercel]

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## SSL/HTTPS

### Vercel
✅ Automático (Let's Encrypt)

### Netlify
✅ Automático (Let's Encrypt)

### Otros
- Usar **Cloudflare** (gratis)
- O configurar Let's Encrypt manualmente

---

## Optimizaciones Post-Deploy

### 1. Google Analytics

```typescript
// app/layout.tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
  strategy="afterInteractive"
/>
```

### 2. Google Search Console

1. **Verificar propiedad**
   - Agregar meta tag
   - O subir archivo HTML

2. **Enviar sitemap**
   ```
   https://inmochile.cl/sitemap.xml
   ```

### 3. Cloudflare (Opcional)

**Ventajas:**
- CDN gratis
- DDoS protection
- SSL
- Cache inteligente

**Setup:**
1. Crear cuenta en Cloudflare
2. Agregar sitio
3. Cambiar nameservers
4. Configurar cache rules

---

## Monitoreo

### 1. Vercel Analytics

**Incluido en plan Pro:**
- Core Web Vitals
- Real User Monitoring
- Performance insights

### 2. Google Analytics 4

**Métricas clave:**
- Usuarios
- Páginas más vistas
- Tasa de rebote
- Conversiones

### 3. Sentry (Errores)

```bash
npm install @sentry/nextjs
```

```javascript
// sentry.client.config.js
Sentry.init({
  dsn: "YOUR_DSN",
  tracesSampleRate: 1.0,
});
```

---

## Backup y Seguridad

### 1. Git

✅ **Siempre usar Git**
- Commits frecuentes
- Branches para features
- Main/Master protegido

### 2. Base de Datos

Si usas DB:
- Backups automáticos diarios
- Supabase: incluido
- PostgreSQL: pg_dump

### 3. Variables de Entorno

❌ **Nunca** commitear `.env.local`  
✅ Usar `.env.local.example`  
✅ Documentar variables necesarias

---

## Troubleshooting

### Build Falla

**Error: Module not found**
```bash
# Limpiar node_modules
rm -rf node_modules package-lock.json
npm install
```

**Error: Out of memory**
```bash
# Aumentar memoria de Node
NODE_OPTIONS=--max-old-space-size=4096 npm run build
```

### Imágenes no Cargan

**Configurar dominios permitidos:**

```typescript
// next.config.ts
module.exports = {
  images: {
    domains: ['images.unsplash.com'],
  },
}
```

### Estilos no Aplican

**Verificar orden de imports:**
```typescript
// app/layout.tsx
import "./globals.css"; // Debe ir primero
```

### 404 en Rutas

**Verificar:**
- Archivos `page.tsx` existen
- Nombres de carpetas correctos
- No hay errores de build

---

## Costos Estimados

### Hosting

| Plataforma | Plan Gratis | Plan Pro |
|------------|-------------|----------|
| **Vercel** | ✅ Sí (hobby) | $20/mes |
| **Netlify** | ✅ Sí | $19/mes |
| **Railway** | ❌ No | $5/mes |
| **AWS** | ✅ 12 meses | Variable |

### Dominio
- **.cl**: $10-15k CLP/año
- **.com**: $12-15 USD/año

### Email Profesional
- **Google Workspace**: $6 USD/mes/usuario
- **Microsoft 365**: $5 USD/mes/usuario

### Total Mensual Estimado
- **Básico**: $0-5 USD/mes (Vercel gratis + dominio)
- **Profesional**: $20-30 USD/mes (Vercel Pro + email)
- **Empresarial**: $50-100 USD/mes (+ CMS, analytics, etc.)

---

## Mantenimiento

### Semanal
- ✅ Verificar que el sitio está online
- ✅ Revisar Analytics
- ✅ Responder consultas de formularios

### Mensual
- ✅ Actualizar propiedades
- ✅ Revisar performance
- ✅ Actualizar dependencias
  ```bash
  npm outdated
  npm update
  ```

### Trimestral
- ✅ Auditoría SEO
- ✅ Revisar Core Web Vitals
- ✅ Actualizar contenido
- ✅ Backup manual

---

## Recursos Útiles

### Documentación
- **Next.js**: https://nextjs.org/docs
- **Vercel**: https://vercel.com/docs
- **Tailwind**: https://tailwindcss.com/docs

### Herramientas
- **PageSpeed Insights**: https://pagespeed.web.dev/
- **GTmetrix**: https://gtmetrix.com/
- **Google Search Console**: https://search.google.com/search-console

### Comunidad
- **Next.js Discord**: https://nextjs.org/discord
- **Stack Overflow**: Tag `next.js`

---

## 🎉 Deploy Exitoso!

Una vez completado:

1. ✅ Sitio online en dominio personalizado
2. ✅ SSL/HTTPS activo
3. ✅ Analytics configurado
4. ✅ SEO básico implementado
5. ✅ Monitoreo activo

**Próximo paso**: Agregar contenido real y comenzar marketing digital.

---

**¿Necesitas ayuda?** Contacta al equipo de desarrollo o consulta la documentación oficial de cada plataforma.



