// Testimonios de clientes
export const TESTIMONIALS = [
  {
    text: "Encontramos nuestra casa soñada en solo 3 semanas. El equipo nos acompañó en cada paso con profesionalismo y calidez.",
    author: "María González",
    role: "Compradora",
    location: "Las Condes",
    rating: 5
  },
  {
    text: "Vendimos nuestra propiedad en tiempo récord y al mejor precio. El servicio fue excepcional desde el primer día.",
    author: "Carlos Rodríguez",
    role: "Vendedor",
    location: "Vitacura",
    rating: 5
  },
  {
    text: "La asesoría fue fundamental para tomar la mejor decisión. Nos ayudaron a encontrar exactamente lo que buscábamos.",
    author: "Ana Martínez",
    role: "Compradora",
    location: "Providencia",
    rating: 5
  },
  {
    text: "Profesionales de primer nivel. Todo el proceso fue transparente y eficiente. Recomendamos 100% sus servicios.",
    author: "Roberto Silva",
    role: "Vendedor",
    location: "La Reina",
    rating: 5
  }
] as const;

// Métricas de la empresa
export const METRICS = {
  sales: 24, // 24B
  properties: 389,
  years: 15,
  clients: 200, // 200k
} as const;

// Servicios principales
export const SERVICES = [
  {
    title: "Gestión Completa de Proyectos Inmobiliarios",
    description: "Gestionamos integralmente proyectos inmobiliarios con más de 15 años de experiencia en el rubro.",
  },
  {
    title: "Corretaje de Propiedades",
    description: "Servicios profesionales de intermediación en compra, venta y arriendo de propiedades.",
  },
  {
    title: "Asesoría y Consultoría Inmobiliaria",
    description: "Asesoramiento experto para tomar las mejores decisiones en el mercado inmobiliario.",
  },
  {
    title: "Productos Innovadores",
    description: "Venta de productos innovadores para propiedades con tecnología de punta.",
  },
] as const;

// Enlaces de navegación
export const NAV_LINKS = [
  { href: '/propiedades', label: 'Propiedades', sectionId: null, isPage: true },
  { href: '/proyectos', label: 'Proyectos', sectionId: null, isPage: true },
  { href: '/#empresa', label: 'Empresa', sectionId: 'empresa', isPage: false },
  { href: '/#servicios', label: 'Servicios', sectionId: 'servicios', isPage: false },
  { href: '/#contacto', label: 'Contacto', sectionId: 'contacto', isPage: false },
  { href: '/blog', label: 'Blog', sectionId: null, isPage: true },
] as const;

export type Testimonial = typeof TESTIMONIALS[number];
export type Service = typeof SERVICES[number];
export type NavLink = typeof NAV_LINKS[number];

