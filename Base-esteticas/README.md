# ServiceTemplate - Plantilla Base para Next.js

Plantilla reutilizable de componente React/Next.js para páginas de servicios.

## 📋 Descripción

Componente completo y personalizable para crear páginas de servicios con las siguientes secciones:

- **Hero** - Imagen de fondo con título y subtítulo
- **Overview** - Descripción del servicio (¿Qué es? / ¿Para quién es?)
- **Benefits** - Grid de beneficios con iconos opcionales
- **Process** - Pasos del proceso con numeración
- **FAQs** - Preguntas frecuentes con acordeón
- **Pricing** - Sección de precios (opcional)
- **CTA** - Llamada a la acción

## 🚀 Uso

### Instalación

1. Copia el archivo `components/ServiceTemplate.tsx` a tu proyecto
2. Asegúrate de tener el componente `Button` importado correctamente
3. Ajusta los imports según tu estructura de carpetas

### Ejemplo de uso

```tsx
import ServiceTemplate from '@/components/ServiceTemplate';

export default function ServicePage() {
  return (
    <ServiceTemplate
      heroImage="/images/service-hero.jpg"
      title="Nombre del Servicio"
      subtitle="Descripción breve del servicio"
      overview="Descripción detallada del servicio..."
      forWhom="Ideal para personas que..."
      benefits={[
        { 
          id: '1', 
          title: 'Beneficio 1', 
          description: 'Descripción del beneficio',
          icon: '✨' 
        },
      ]}
      processSteps={[
        { 
          id: '1', 
          step: 1, 
          title: 'Paso 1', 
          description: 'Descripción del paso' 
        },
      ]}
      faqs={[
        { 
          id: '1', 
          question: '¿Pregunta?', 
          answer: 'Respuesta...' 
        },
      ]}
      pricing={{
        startingAt: '150',
        note: 'Precio puede variar'
      }}
    />
  );
}
```

## 📦 Dependencias

- React
- Next.js
- Tailwind CSS
- Componente Button (debe estar en `./Button`)

## 📝 Props

Ver `components/ServiceTemplate.tsx` para la documentación completa de props e interfaces TypeScript.

## 📄 Licencia

Libre para uso personal y comercial.
