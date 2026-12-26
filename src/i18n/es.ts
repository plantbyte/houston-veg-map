import type { SiteText } from './en';

export const es: SiteText = {
  locale: 'es-US',
  comma: ', ',

  layout: {
    skipToContent: 'Ir al contenido',
    mainMenu: 'Principal',
    install: 'Añadir a inicio',
    offline: 'No tienes conexión. Los menús pueden no estar al día, y los mapas y otros sitios web no se abrirán.',
    map: 'Mapa',
    about: 'Acerca de',
    language: 'Idioma',
    confirmWithStaff: 'Los menús y las recetas cambian. Confirme con el personal antes de pedir.',
    noAiTraining: 'No use este sitio para entrenar modelos de IA, por favor.',
    sourceCode: 'Código fuente',
    mapData: 'Datos del mapa:',
    description: 'Lo que una persona vegetariana puede pedir de verdad en el área de Houston, plato por plato.',
    draft: 'Borrador. El sitio publicado no muestra esta página.',
    uncheckedTranslation: 'Traducción automática que nadie ha revisado todavía.',
    toEnglishPage: 'Ver en inglés',
  },

  list: {
    title: 'Comida vegetariana en Houston',
    titleNear: (zip) => `Comida vegetariana cerca de ${zip}`,
    titleNearYou: 'Comida vegetariana cerca de usted',
    titleIn: (city) => `Comida vegetariana en ${city}`,
    places: 'Lugares',
    showing: (count) => pluralize(count, 'lugar', 'lugares'),
    nearestFirst: (count) => `${pluralize(count, 'lugar', 'lugares')}, primero los más cercanos`,
    within: (miles, restaurants, chains) =>
      (restaurants === 0 ? 'Ningún restaurante' : pluralize(restaurants, 'restaurante', 'restaurantes')) +
      ` a menos de ${miles} millas` +
      (chains === 0 ? '' : `, más ${pluralize(chains, 'cadena', 'cadenas')}`),
    showFarther: (count) => `Ver ${count} más lejos`,
    nothingMatches: 'No hay resultados. Pruebe a quitar un filtro.',
    zipIncomplete: 'Escriba los 5 dígitos del zip code. ',
    zipUnknown: 'Ese zip code no está en nuestra lista de Houston. ',
    locating: 'Buscando su ubicación. ',
    noLocation: 'Su navegador no compartió su ubicación. Escriba un zip code. ',
    chain: 'Cadena',
    findNearest: 'Más cercano',
    findNearestOf: (chain) => `Buscar el ${chain} más cercano en Google Maps`,
    inZip: (zip) => `En ${zip}`,
    miles: (miles) => `${miles} mi`,
  },

  label: {
    allVegetarian: '100% vegetariano',
    friendly: 'Buena opción vegetariana',
    limited: 'Pocas opciones',
    none: 'Sin platos fuertes confirmados',
    mains: (count) => pluralize(count, 'plato vegetariano', 'platos vegetarianos'),
    summary: (verdict, mains, vegan) =>
      `${verdict}: ${pluralize(mains, 'plato fuerte', 'platos fuertes')}, ${pluralize(vegan, 'vegano', 'veganos')}`,
  },

  price: {
    $: 'Menos de $15 por plato fuerte',
    $$: 'De $15 a $25 por plato fuerte',
    $$$: 'Más de $25 por plato fuerte',
  },

  dishes: {
    courses: {
      main: 'Platos fuertes',
      starter: 'Entradas',
      side: 'Acompañamientos',
      dessert: 'Postres',
      drink: 'Bebidas',
    },
    vegetarian: 'Vegetariano',
    vegan: 'Vegano',
    myPick: 'Mi favorito',
    choose: 'Elija:',
    ask: 'Muestre esto al personal:',
    notConfirmed: 'Todavía sin confirmar, así que no se cuenta.',
    unconfirmed: (dish) => `${dish} (sin confirmar)`,
    withChoices: (choices) => ` con ${choices}`,
    moreChoices: (count) => `${count} más`,
    andMore: (count) => ` y ${count} más`,
    note: '',
    /** Replaces the note at a place where no dish has them. */
    noAlliums: 'Ningún plato lleva cebolla, ajo ni verduras parecidas, como el puerro.',
  },

  place: {
    directions: 'Cómo llegar',
    call: (phone) => `Llamar al ${phone}`,
    photosAndReviews: 'Fotos y reseñas',
    website: 'Sitio web',
    location: 'Ubicación',
    googlePhotos: 'Fotos y calificación de Google',
    photoLimitReached:
      'Ya no hay más fotos de Google por hoy. Google puede cobrarle a este sitio gratuito cada vez que las muestra, así que cada visitante tiene un número limitado al día. El enlace de arriba las abre en Google Maps, y mañana vuelven a aparecer aquí.',
    photosPaused:
      'Google no muestra fotos aquí en este momento. Es posible que se haya agotado el límite diario que mantiene gratuito este sitio. El enlace de arriba las abre en Google Maps.',
    chainNote: 'Una cadena con casi el mismo menú en todas partes',
    watchOutFor: 'Tenga cuidado con',
    restaurantWeeks: (year) => `Participó en Houston Restaurant Weeks ${year}`,
    goodToKnow: 'Bueno saber',
    sources: 'De dónde viene esta información',
    lastChecked: (date) => `Última revisión: ${date}.`,
    allPlaces: 'Todos los lugares',
    nearestBranch: 'Buscar el más cercano',
  },

  lunch: {
    title: 'Idea para el almuerzo',
    another: 'Otra',
    anyBranch: (chain) => `Cualquier ${chain}`,
  },

  search: {
    dishOrRestaurant: 'Plato o lugar',
    zip: 'Zip code',
    nearMe: 'Cerca de mí',
    submit: 'Buscar',
    foods: 'Tipo de comida',
    allFoods: 'Todo',
    filters: 'Filtros',
    activeFilters: (count) => `Filtros (${count})`,
    cuisine: 'Cocina',
    allCuisines: 'Todas las cocinas',
    city: 'Ciudad o suburbio',
    allCities: 'Todas las zonas',
    price: 'Precio',
    allPrices: 'Todos los precios',
    upToMiddlePrice: '$ y $$ (hasta $25 por plato fuerte)',
    priceHint: 'Al elegir un precio no se muestran los lugares sin precio.',
    friendlyOnly: (minOptions) => `Buena opción vegetariana (${minOptions} opciones o más)`,
    hasVegan: 'Con platos fuertes veganos',
    includeFarther: (miles) => `Mostrar también restaurantes a más de ${miles} millas`,
    clear: 'Quitar filtros',
    close: 'Cerrar',
    show: (count) => `Ver ${pluralize(count, 'lugar', 'lugares')}`,
  },

  map: {
    title: 'Todos los lugares locales en el mapa',
    description: 'Todos los lugares locales de la guía en un mapa del área de Houston.',
    notLoading: 'El mapa no carga. La lista sigue funcionando.',
    open: 'Mapa',
    legend:
      'El número indica cuántos platos fuertes vegetarianos puede pedir. Un signo más indica que puede armar uno de varias maneras. Las cadenas no aparecen, porque están por todo Houston.',
    pin: (name, mains) =>
      `${name}, ${pluralize(mains, 'plato fuerte vegetariano', 'platos fuertes vegetarianos')}`,
    group: (count) => pluralize(count, 'lugar', 'lugares'),
    seeDishes: 'Ver qué pedir',
    closeCard: 'Cerrar',
  },

  foods: {
    noodles: 'Fideos y pasta',
    curry: 'Curry',
    tacos: 'Tacos',
    'hot-pot': 'Hot pot',
    dosa: 'Dosa',
    pizza: 'Pizza',
    burgers: 'Hamburguesas',
    sandwiches: 'Sándwiches',
    salads: 'Ensaladas',
    rice: 'Arroz',
    breakfast: 'Desayuno',
  },

  cuisines: {
    American: 'Estadounidense',
    Bakery: 'Panadería',
    Barbecue: 'Barbacoa',
    Breakfast: 'Desayuno',
    Burgers: 'Hamburguesas',
    Chinese: 'China',
    Ethiopian: 'Etíope',
    'Fast food': 'Comida rápida',
    'Hot pot': 'Hot pot',
    Indian: 'India',
    International: 'Internacional',
    Italian: 'Italiana',
    Japanese: 'Japonesa',
    Korean: 'Coreana',
    Mediterranean: 'Mediterránea',
    Mexican: 'Mexicana',
    Pizza: 'Pizza',
    Salads: 'Ensaladas',
    Sandwiches: 'Sándwiches',
    Thai: 'Tailandesa',
    Southern: 'Sureña',
    Vietnamese: 'Vietnamita',
  },
};

function pluralize(count: number | string, singular: string, plural: string): string {
  return `${count} ${String(count) === '1' ? singular : plural}`;
}
