import type { AboutText } from './en';

export const aboutEs: AboutText = {
  title: 'Acerca de',
  description: 'Cómo un restaurante recibe la etiqueta de buena opción vegetariana y qué significan las etiquetas.',
  heading: 'Acerca de esta guía',
  intro:
    'No como carne, y en muchos restaurantes de Houston no sabía qué podía pedir. A otras personas les pasa lo mismo, así que preparé esta lista para encontrar rápido algo que comer. No he ido a muchos de estos restaurantes. La mayoría de los platos vienen de menús, sitios web de restaurantes y artículos, y casi todas las páginas incluyen enlaces a sus fuentes.',
  labels: {
    heading: 'Qué significan las etiquetas',
    vegetarian:
      'Sin carne, aves, pescado ni mariscos, y tampoco caldo de carne, salsa de pescado, salsa de ostras, manteca de cerdo ni gelatina. Puede llevar huevo y lácteos.',
    vegan: 'Tampoco lleva huevo, lácteos ni miel. Todo plato vegano cuenta también como vegetariano.',
    friendly: (minOptions) => `Hay ${minOptions} opciones o más para un plato fuerte vegetariano.`,
    limited: (minOptions) => `Hay menos de ${minOptions} opciones, pero se puede comer allí si sabe qué pedir.`,
    none: 'Ningún plato fuerte es vegetariano con seguridad. La página dice con qué tener cuidado.',
    allVegetarian: 'Nada en el menú lleva carne, aves, pescado ni mariscos.',
  },
  counting: {
    heading: 'Cómo se cuentan las opciones',
    paragraphs: [
      'Cada plato fuerte vegetariano es una opción, y el mismo plato en otro tamaño o con otra proteína sigue siendo una. Un plato que usted arma, como una ensalada o un hot pot, cuenta una vez por cada ingrediente vegetariano principal que puede elegir, como falafel o tofu. En ese caso, el número de platos lleva un signo más, como en 2+ platos fuertes.',
      'Un plato cuenta cuando el menú dice que es vegetariano, cuando el menú no menciona nada que una persona vegetariana evite, o cuando el personal o una guía reciente de comida vegetariana dice que está bien. El caldo de carne, la manteca de cerdo y la salsa de pescado suelen esconderse en sopas, frijoles, arroz y currys, así que esos platos necesitan primero una respuesta clara. Los platos que necesitan un cambio cuentan si la cocina lo hace.',
    ],
  },
  price: {
    heading: 'Qué significan los precios',
    paragraphs: [
      'Los signos muestran lo que suele costar un plato fuerte vegetariano, o una persona en un bufé libre: $ es menos de $15, $$ es de $15 a $25 y $$$ es más de $25, sin impuestos ni propina.',
      'Son estimaciones a partir de menús y otros precios públicos, y las sucursales de una cadena pueden variar. Un lugar sin signo no tiene un precio que se haya podido confirmar.',
    ],
  },
  chains: {
    heading: 'Cadenas',
    paragraphs: [
      'Las cadenas están aquí para que cada código postal tenga una respuesta. Sus platos vienen del menú, el sitio web o la lista de ingredientes de la propia cadena, y cada página enlaza a lo que usó. Un plato que solo venden algunas sucursales aparece en la lista, pero no se cuenta.',
      'Esta guía no tiene relación con ningún restaurante ni cadena.',
    ],
  },
  ordering: {
    heading: 'Antes de pedir',
    paragraphs: [
      'Los menús, las recetas y los cocineros cambian, así que diga siempre al personal lo que no come. Esta guía no trata sobre alergias ni sobre freidoras y parrillas compartidas, a menos que una página lo diga.',
    ],
  },
  translations: {
    heading: 'Idiomas',
    paragraphs: [
      'Los textos se escriben en inglés y los traduce una IA. Cada página avisa cuando nadie ha revisado todavía su traducción. Si una traducción y la página en inglés no coinciden, confíe en la página en inglés.',
    ],
  },
  training: {
    heading: 'No usar para entrenar IA',
    paragraphs: [
      'Puede leer, compartir y adaptar los textos de esta guía si menciona la fuente, no les da un uso comercial y publica su versión con las mismas condiciones. No puede usarlos para entrenar modelos de IA ni incluirlos en un conjunto de datos con ese fin.',
      'Un asistente de IA puede abrir una página para responder la pregunta de una persona. Debe incluir un enlace a esa página.',
    ],
  },
  google: {
    heading: 'Fotos y calificaciones',
    paragraphs: [
      'Las fotos, las estrellas, el número de reseñas y el horario vienen directamente de Google Maps. Algunas fotos son del restaurante y otras de sus visitantes. Muestran todo el restaurante, no solo sus platos vegetarianos.',
      'Google puede cobrarle a este sitio por las fotos, así que cada visitante tiene un número limitado al día. Después, un enlace las abre en Google Maps.',
    ],
    terms: 'Condiciones de Google',
    privacy: 'Política de privacidad de Google',
  },
};
