import siteData from '@/informacion-ftm.json';

export const SITE_CONFIG = {
  empresa: {
    nombre: siteData.empresa.nombre,
    eslogan: siteData.empresa.eslogan,
    descripcion: siteData.empresa.descripcion,
    servicios: siteData.empresa.servicios,
    filosofia: siteData.empresa.filosofia,
    diferencial: siteData.empresa.diferencial,
  },
  contacto: {
    telefono_movil: siteData.contacto.telefono_movil,
    telefono_fijo: siteData.contacto.telefono_fijo,
    email: siteData.contacto.email,
    direccion: siteData.contacto.direccion,
    whatsapp: siteData.contacto.whatsapp,
  },
  seo: {
    title: `${siteData.empresa.nombre} - ${siteData.empresa.eslogan}`,
    description: siteData.empresa.descripcion,
    keywords: [
      'inmobiliaria',
      'propiedades',
      'chile',
      'santiago',
      'ftm',
      'venta',
      'arriendo',
      'casas',
      'departamentos',
      'corretaje',
      'gestion inmobiliaria',
      'proyectos inmobiliarios',
    ],
  },
  proyectos: {
    activos: siteData.proyectos.activos,
    vendidos: siteData.proyectos.vendidos,
  },
  servicios_detallados: siteData.servicios_detallados,
  navegacion: siteData.navegacion,
  video: siteData.video,
  mapa: siteData.mapa,
  tecnologia: siteData.tecnologia,
  copyright: siteData.copyright,
} as const;

export type SiteConfig = typeof SITE_CONFIG;

