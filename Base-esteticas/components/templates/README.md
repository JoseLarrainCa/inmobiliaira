# Plantillas de Servicios

Esta carpeta contiene las plantillas base para crear páginas de servicios personalizadas.

## Estructura

- **ServiceTemplateBase.tsx** - Plantilla base original. No modificar directamente.
- **ServiceTemplateExample.tsx** - Ejemplo de cómo personalizar la plantilla base.

## Cómo usar

### 1. Crear una nueva plantilla personalizada

1. Copia `ServiceTemplateBase.tsx` o `ServiceTemplateExample.tsx`
2. Renombra el archivo según tu servicio (ej: `FacialTreatmentTemplate.tsx`, `MassageTemplate.tsx`)
3. Cambia el nombre del componente dentro del archivo
4. Personaliza según tus necesidades

### 2. Personalizaciones comunes

#### Cambiar estilos
- Modifica las clases de Tailwind CSS en las secciones
- Cambia colores de fondo (`bg-off-white`, `bg-soft-beige`, etc.)
- Ajusta espaciados y tamaños

#### Agregar nuevas secciones
```tsx
{/* Nueva sección personalizada */}
<section className="section-padding bg-off-white">
  <div className="container-custom">
    <h2 className="font-heading text-charcoal text-center mb-8">Título</h2>
    <p>Contenido personalizado</p>
  </div>
</section>
```

#### Modificar props
- Agrega nuevas propiedades a la interfaz `ServiceTemplateProps`
- Usa esas props en el componente según necesites

#### Cambiar layout
- Modifica los grids (`grid-cols-1 md:grid-cols-2`)
- Cambia el orden de las secciones
- Ajusta el diseño de componentes individuales

### 3. Ejemplo de uso

```tsx
import FacialTreatmentTemplate from '@/components/templates/FacialTreatmentTemplate';

export default function FacialPage() {
  return (
    <FacialTreatmentTemplate
      heroImage="/images/facial-hero.jpg"
      title="Tratamiento Facial"
      subtitle="Rejuvenece tu piel"
      overview="Descripción del tratamiento..."
      forWhom="Ideal para personas que..."
      benefits={[...]}
      processSteps={[...]}
      faqs={[...]}
      pricing={{
        startingAt: "150",
        note: "Precio puede variar"
      }}
    />
  );
}
```

## Notas

- Mantén `ServiceTemplateBase.tsx` sin modificar para tener siempre una referencia
- Cada plantilla personalizada puede tener su propia estructura y estilos
- Puedes crear tantas copias personalizadas como servicios tengas
