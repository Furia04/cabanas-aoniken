export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'wind'
    | 'utensils'
    | 'flame'
    | 'car'
    | 'tv'
    | 'wifi'
    | 'heart'
    | 'accessibility';
}

export interface ReviewItem {
  author: string;
  meta: string;
  quote: string;
  highlight: string;
}

export interface SurroundingItem {
  index: string;
  name: string;
  distance: string;
  description: string;
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const siteConfig = {
  business: {
    name: 'Cabañas Aoniken',
    shortName: 'Aoniken',
    tagline: 'San José de Jáchal · San Juan',
    regionEyebrow: 'San José de Jáchal · Corredor Ruta 40',
    coordinates: {
      lat: -30.2558932,
      lng: -68.7143664,
      display: '-30.2559° S · 68.7144° O',
    },
    plusCode: 'P7VP+J7 San José de Jáchal, San Juan',
    googleMapsUrl:
      'https://www.google.com/maps/place/Caba%C3%B1as+Aoniken/@-30.2559256,-68.7163673,17z/data=!4m6!3m5!1s0x96836882922903db:0xb223e9dc7daf70b!8m2!3d-30.2558932!4d-68.7143664!16s%2Fg%2F11fzwrps8m',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=-30.2558932,-68.7143664&z=15&output=embed',
    rating: 4.3,
    reviewCount: 34,
    fiveStarCount: 20,
  },
  contact: {
    isDemoNumber: true,
    whatsappNumber: '5492640000000',
    displayPhone: '+54 9 264 000-0000 (Demo)',
    demoNote:
      'Modo propuesta: al confirmar con los dueños, se reemplaza este número de demostración y las fotos en src/data/siteConfig.ts.',
  },
  images: {
    hero: {
      src: asset('images/hero-cabanas-sierras.jpg'),
      alt: 'Vista exterior al atardecer de cabañas rurales en San José de Jáchal con las sierras de San Juan de fondo',
      caption: 'Predio tranquilo con vista abierta a las sierras de Jáchal',
    },
    quincho: {
      src: asset('images/quincho-parrilla.jpg'),
      alt: 'Quincho rural techado con postes de madera, caña y parrilla de ladrillo visto',
      caption: '01 / Quincho de caña y parrilla de ladrillo',
    },
    interior: {
      src: asset('images/interior-cabana.jpg'),
      alt: 'Estar comedor de cabaña con techo de madera, pared de ladrillo visto y luz natural',
      caption: '02 / Calidez interior de ladrillo y madera',
    },
    dormitorio: {
      src: asset('images/dormitorio-serrano.jpg'),
      alt: 'Dormitorio de cabaña ordenado con vigas de madera y ropa de cama en tonos arena y oliva',
      caption: 'Descanso silencioso y limpieza cuidada en cada cabaña',
    },
    entorno: {
      src: asset('images/entorno-huaco-jachal.jpg'),
      alt: 'Ruta panorámica en la Cuesta de Huaco con cerros rojizos rumbo al valle de Jáchal',
      caption: 'Cuesta de Huaco · Corredor norte de San Juan',
    },
  },
  amenities: [
    {
      id: 'ac',
      title: 'Aire acondicionado split',
      description: 'Climatización individual para los veranos cuyanos y noches frescas.',
      icon: 'wind',
    },
    {
      id: 'kitchenette',
      title: 'Kitchenette equipada',
      description: 'Mesada con bacha de acero, heladera bajo mesada y vajilla básica.',
      icon: 'utensils',
    },
    {
      id: 'parrilla',
      title: 'Parrilla bajo quincho de caña',
      description: 'Asador de ladrillo visto al resguardo del sol sanjuanino.',
      icon: 'flame',
    },
    {
      id: 'parking',
      title: 'Cochera cubierta junto a la cabaña',
      description: 'Ingreso cómodo en vehículo dentro del predio cerrado.',
      icon: 'car',
    },
    {
      id: 'tv',
      title: 'Televisor y Wi-Fi en el predio',
      description: 'Conectividad y entretenimiento para planificar tu ruta.',
      icon: 'tv',
    },
    {
      id: 'owners',
      title: 'Atención directa de sus dueños',
      description: 'Recibimiento cercano, sin intermediarios ni comisiones.',
      icon: 'heart',
    },
  ] satisfies AmenityItem[],
  preferenceChips: [
    'Cochera cubierta',
    'Viajo por Ruta 40 / de paso',
    'Estadía de varias noches',
    'Acceso sin escalones / silla de ruedas',
  ],
  reviews: [
    {
      author: 'Fabián Saavedra',
      meta: 'Reseña en Google Maps',
      quote:
        'Una tranquilidad absoluta, muy buena limpieza y los dueños muy hospitalarios. Un lugar súper recomendable para descansar en Jáchal.',
      highlight: 'Tranquilidad y limpieza',
    },
    {
      author: 'Belén Dening',
      meta: 'Reseña en Google Maps',
      quote:
        'Cabañas muy bien equipadas, con una vista hermosa a las sierras y dueños muy serviciales y amorosos en todo momento.',
      highlight: 'Hospitalidad',
    },
    {
      author: 'Lucas del Blanco',
      meta: 'Local Guide · Google Maps',
      quote: 'Los dueños brindan una excelente atención. Un hermoso lugar.',
      highlight: 'Atención personal',
    },
    {
      author: 'Resumen de huéspedes',
      meta: 'Opiniones verificadas',
      quote:
        'Hermoso lugar, esmerada atención gracias a sus propietarios y súper limpieza.',
      highlight: 'Valoración general',
    },
  ] satisfies ReviewItem[],
  surroundings: [
    {
      index: '01',
      name: 'Centro de San José de Jáchal y Santuario San José',
      distance: '~5 min',
      description:
        'Plaza principal, casonas históricas de adobe y el templo Monumento Histórico Nacional.',
    },
    {
      index: '02',
      name: 'Ruta de los Molinos Harineros',
      distance: '10–45 min',
      description:
        'Antiguos molinos hidráulicos de los siglos XVIII y XIX, patrimonio histórico de la región.',
    },
    {
      index: '03',
      name: 'Garganta del Río Jáchal',
      distance: '20 km',
      description:
        'Cañón natural de paredes rocosas sobre el río, ideal para paisajes y salidas de aventura.',
    },
    {
      index: '04',
      name: 'Cuesta de Huaco y Embalse Cauquenes',
      distance: '38 km',
      description:
        'Camino escénico de cerros rojizos, túneles de piedra y el pueblo natal de Buenaventura Luna.',
    },
    {
      index: '05',
      name: 'Dique Cuesta del Viento (Rodeo)',
      distance: '47 km',
      description:
        'Espejo de agua turquesa al pie de la cordillera por la RN 150, referente de windsurf y kitesurf.',
    },
  ] satisfies SurroundingItem[],
};
