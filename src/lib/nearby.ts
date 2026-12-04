import places from './nearby-places.json';
import type { TopicContent, TopicEntry, TopicLocale } from './topic-types';

type Place = (typeof places)[number];

export const nearbyLabel = {
  es: 'Qué ver cerca de los Balcones de Madrid',
  gl: 'Que ver preto dos Balcóns de Madrid',
  en: 'Places to visit near Balcóns de Madrid',
};

const labels = {
  es: { tips: 'Consejos de visita', route: 'Recorrido recomendado', photos: 'Dónde hacer fotos', stay: 'Dónde alojarse', access: 'Apertura y entradas', transport: 'Cómo llegar', free: 'Acceso gratuito', current: 'Consulta las condiciones de visita y reserva antes de salir.', day: 'Planea la parada con luz natural.', map: 'Cómo llegar en Google Maps', reviews: 'Reseñas y puntuación en Google Maps', contact: 'Información y contacto del lugar', area: 'Dirección', location: 'Ubicación', info: 'Datos prácticos', view: 'Mirador', dock: 'Embarcadero', heritage: 'Patrimonio', museum: 'Museo y artesanía', nature: 'Naturaleza' },
  gl: { tips: 'Consellos de visita', route: 'Percorrido recomendado', photos: 'Onde facer fotos', stay: 'Onde durmir', access: 'Apertura e entradas', transport: 'Como chegar', free: 'Acceso de balde', current: 'Consulta as condicións de visita e reserva antes de saír.', day: 'Planea a parada con luz natural.', map: 'Como chegar en Google Maps', reviews: 'Opinións e puntuación en Google Maps', contact: 'Información e contacto do lugar', area: 'Enderezo', location: 'Situación', info: 'Datos prácticos', view: 'Miradoiro', dock: 'Embarcadoiro', heritage: 'Patrimonio', museum: 'Museo e artesanía', nature: 'Natureza' },
  en: { tips: 'Visiting tips', route: 'Suggested visit', photos: 'Photo spots', stay: 'Where to stay', access: 'Opening and admission', transport: 'Getting there', free: 'Free access', current: 'Check visiting hours, admission and booking before leaving.', day: 'Plan your stop in daylight.', map: 'Directions in Google Maps', reviews: 'Ratings and reviews on Google Maps', contact: 'Visitor information and contacts', area: 'Address', location: 'Location', info: 'Practical information', view: 'Viewpoint', dock: 'Boat landing', heritage: 'Heritage', museum: 'Museum and crafts', nature: 'Nature' },
};

const advice = {
  view: {
    es: ['Deja el coche en un espacio habilitado y termina a pie por el acceso indicado. Si hay niebla, mueve la parada a la parte más despejada del día.', 'Encuadra primero la línea del río desde la zona de observación. Para un segundo plano, usa la vegetación próxima como marco.'],
    gl: ['Deixa o coche nun espazo habilitado e remata a pé polo acceso indicado. Se hai néboa, move a parada á parte máis despexada do día.', 'Encadra primeiro a liña do río desde a zona de observación. Para un segundo plano, usa a vexetación próxima como marco.'],
    en: ['Leave the car in a designated space and finish on foot via the signed approach. In fog, move the stop to the clearest part of the day.', 'Frame the line of the river from the viewing area first. For a second shot, use nearby vegetation to frame the scene.'],
  },
  heritage: {
    es: ['Empieza por el exterior para situar la entrada y los distintos cuerpos del edificio. Consulta las condiciones de acceso antes de planear la visita interior.', 'Fotografía el conjunto desde el espacio de acceso y acércate después a los detalles de piedra visibles desde el recorrido permitido.'],
    gl: ['Comeza polo exterior para situar a entrada e os distintos corpos do edificio. Consulta as condicións de acceso antes de planear a visita interior.', 'Fotografa o conxunto desde o espazo de acceso e achégate despois aos detalles de pedra visibles desde o percorrido permitido.'],
    en: ['Start outside to identify the entrance and the different parts of the building. Check visiting arrangements before planning to go inside.', 'Photograph the whole structure from the approach, then look for stonework details visible from the visitor route.'],
  },
  dock: {
    es: ['Revisa el nombre del muelle en tu billete y reserva tiempo para bajar a pie desde el coche. Consulta al operador si necesitas un acceso sin escalones.', 'Desde la zona de espera, encuadra el río con la ladera de fondo y deja libre el paso al embarque.'],
    gl: ['Revisa o nome do peirao no billete e reserva tempo para baixar a pé desde o coche. Consulta coa empresa se precisas acceso sen chanzos.', 'Desde a zona de espera, encadra o río coa ladeira ao fondo e deixa libre o paso ao embarque.'],
    en: ['Match the pier name to your ticket and allow time to walk down from the car. Ask the operator about step-free access if you need it.', 'Frame the river against the hillside from the waiting area and keep the boarding route clear.'],
  },
  museum: {
    es: ['Confirma el horario antes de añadir esta parada. Dentro, empieza por el panel introductorio y usa las piezas para seguir la historia en orden.', 'Para una foto del interior, pregunta primero al personal. La entrada del edificio da contexto a la visita.'],
    gl: ['Confirma o horario antes de engadir esta parada. Dentro, comeza polo panel introdutorio e usa as pezas para seguir a historia en orde.', 'Para unha foto do interior, pregunta primeiro ao persoal. A entrada do edificio dá contexto á visita.'],
    en: ['Check the opening hours before adding this stop. Inside, start with the introductory panel and follow the story through the exhibits.', 'Ask staff before taking indoor photographs. A shot of the entrance puts the visit in context.'],
  },
  nature: {
    es: ['Lleva calzado con agarre y reserva tiempo para el regreso. Quédate en el camino indicado cuando el piso esté húmedo.', 'Aprovecha el encuadre desde el sendero y deja libres los tramos estrechos cuando pares a hacer fotos.'],
    gl: ['Leva calzado con agarre e reserva tempo para a volta. Queda no camiño indicado cando o piso estea húmido.', 'Aproveita o encadre desde o carreiro e deixa libres os treitos estreitos cando pares a facer fotos.'],
    en: ['Wear shoes with grip and allow time for the return. Keep to the marked path when the ground is wet.', 'Compose your shot from the path and keep narrow sections clear when you stop for photos.'],
  },
};

function placeName(place: Place, locale: TopicLocale) {
  if (locale === 'es') return place.name;
  const localizedName = place.name
    .replace(/^Mirador\b/, locale === 'gl' ? 'Miradoiro' : 'Viewpoint')
    .replace(/^Monasterio\b/, locale === 'gl' ? 'Mosteiro' : 'Monastery')
    .replace(/^Iglesia\b/, locale === 'gl' ? 'Igrexa' : 'Church')
    .replace(/^Embarcadero\b/, locale === 'gl' ? 'Embarcadoiro' : 'Boat landing')
    .replace(/^Cascada\b/, locale === 'gl' ? 'Fervenza' : 'Waterfall')
    .replace(/^Playa fluvial\b/, locale === 'gl' ? 'Praia fluvial' : 'River beach')
    .replace(/^Ruinas del monasterio/, locale === 'gl' ? 'Ruínas do mosteiro' : 'Monastery ruins')
    .replace(/^Pasarelas del río/, locale === 'gl' ? 'Pasarelas do río' : 'Walkways of the River')
    .replace(/^Necrópolis/, locale === 'gl' ? 'Necrópole' : 'Necropolis')
    .replace(/^Castillo/, locale === 'gl' ? 'Castelo' : 'Castle')
    .replace(/^Castaño Milenario/, locale === 'gl' ? 'Castiñeiro Milenario' : 'Ancient Chestnut')
    .replace(/^Museo del Ferrocarril de Galicia$/, locale === 'gl' ? 'Museo do Ferrocarril de Galicia' : 'Galicia Railway Museum')
    .replace(/^Embarcadoiro dos Chancís$/, locale === 'en' ? 'Os Chancís boat landing' : 'Embarcadoiro dos Chancís')
    .replace(/^Boat landing de la Diputación de Lugo - Ponte do Sil$/, 'Ponte do Sil landing · Lugo Provincial Council');
  if (locale === 'gl') {
    return localizedName.replace('de la Columna', 'da Columna').replace(/ de A /g, ' da ').replace(/ de O /g, ' do ').replace(/ de As /g, ' das ');
  }
  return localizedName.replace(/^(Viewpoint|Monastery|Church|Boat landing|Waterfall|River beach|Castle|Necropolis|Ancient Chestnut|Monastery ruins) de /, '$1 of ');
}

const visitDetails: Record<string, Record<TopicLocale, string>> = {
  'cerca/santa-cristina': {
    es: 'Entrada general de 2 €. Consulta el calendario y reserva la lanzadera cuando sea obligatoria. Fuera del horario de apertura, el acceso en coche privado está restringido.',
    gl: 'Entrada xeral de 2 €. Consulta o calendario e reserva a lanzadeira cando sexa obrigatoria. Fóra do horario de apertura, o acceso en coche privado está restrinxido.',
    en: 'General admission is €2. Check the calendar and book the shuttle on dates when it is compulsory. Private-car access is restricted outside opening hours.',
  },
  'cerca/mirador-de-castro': {
    es: 'Propiedad privada. Consulta el acceso con Camping Canón do Sil en el +34 608 537 017.',
    gl: 'Propiedade privada. Consulta o acceso co Camping Canón do Sil no +34 608 537 017.',
    en: 'Private property. Check access with Camping Canón do Sil on +34 608 537 017.',
  },
  'cerca/santo-estevo': {
    es: 'Los claustros abren de 11:00 a 17:00, con último acceso a las 16:30, excepto durante el cierre del parador. La iglesia tiene condiciones de visita propias.',
    gl: 'Os claustros abren de 11:00 a 17:00, coa última entrada ás 16:30, agás durante o peche do parador. A igrexa ten condicións de visita propias.',
    en: 'The cloisters open from 11:00 to 17:00, with last entry at 16:30, except during parador closures. The church has separate visiting arrangements.',
  },
  'cerca/monasterio-san-paio-de-abeleda': {
    es: 'Organiza la parada como visita exterior y respeta los cierres de las ruinas.',
    gl: 'Organiza a parada como visita exterior e respecta os peches das ruínas.',
    en: 'Plan this as an exterior visit and respect any barriers around the ruins.',
  },
};

export function getNearbyPlace(slug: string, locale: TopicLocale) {
  const place = places.find((item) => item.slug === slug);
  if (!place) return;
  const l = labels[locale];
  const access = visitDetails[slug]?.[locale] ?? (place.free && (place.kind === 'view' || place.kind === 'nature') ? `${l.free}. ${l.day}` : l.current);
  const details = {
    es: {
      transport: `Desde ${place.origin}, orienta el trayecto por ${place.via}. Usa el punto del mapa para preparar el último tramo.`,
      steps: [`Sal desde ${place.origin} hacia ${place.via}.`, 'Sigue el acceso indicado en el mapa y las señales del lugar.', 'Dedica la parada al punto descrito arriba y vuelve por el mismo acceso.'],
      stay: `Si agrupas varias visitas en esta zona, usa ${place.origin} como referencia para buscar alojamiento y reducir desplazamientos.`,
      questions: ['¿Por dónde llego?', '¿Cuándo puedo ir y cuánto cuesta?', '¿Qué merece más atención?', '¿Qué conviene preparar?', '¿Dónde puedo ver opiniones?'],
    },
    gl: {
      transport: `Desde ${place.origin}, orienta o traxecto por ${place.via}. Usa o punto do mapa para preparar o último treito.`,
      steps: [`Sae desde ${place.origin} cara a ${place.via}.`, 'Segue o acceso indicado no mapa e os sinais do lugar.', 'Dedica a parada ao punto descrito arriba e volve polo mesmo acceso.'],
      stay: `Se agrupas varias visitas nesta zona, usa ${place.origin} como referencia para buscar aloxamento e reducir desprazamentos.`,
      questions: ['Por onde chego?', 'Cando podo ir e canto custa?', 'Que merece máis atención?', 'Que convén preparar?', 'Onde podo ver opinións?'],
    },
    en: {
      transport: `From ${place.origin}, approach via ${place.via}. Use the map pin to plan the final stretch.`,
      steps: [`Start in ${place.origin} and head towards ${place.via}.`, 'Follow the approach on the map and local signs.', 'Spend time at the feature described above and return by the same approach.'],
      stay: `If you are grouping several stops in this area, start your accommodation search around ${place.origin} to cut down on driving.`,
      questions: ['How do I get there?', 'When can I go and what does it cost?', 'What should I look for?', 'What should I prepare?', 'Where can I find visitor reviews?'],
    },
  }[locale];
  const localizedApproach = place.approach?.[{ es: 0, gl: 1, en: 2 }[locale]];
  if (localizedApproach) {
    details.transport = localizedApproach;
    details.steps[0] = localizedApproach;
  }
  const [tips, photo] = advice[place.kind as keyof typeof advice][locale];
  const mapBase = 'https://www.google.com/maps';
  const maps = `${mapBase}/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}`)}`;
  const directions = `${mapBase}/dir/?api=1&destination=${place.geo.join(',')}`;
  const reviews = maps;
  const operators: Record<string, string> = {
    'cerca/mirador-de-castro': 'Camping Canón do Sil',
    'cerca/mirador-de-a-cividade': 'Concello de Sober',
    'cerca/mirador-pena-do-castelo': 'Concello de Sober',
    'cerca/museo-ferrocarril-galicia': 'Fundación dos Ferrocarrís de Galicia',
    'cerca/rectoral-de-gundivos': 'Olería de Gundivós · Elías González',
    'cerca/monasterio-san-vicente-do-pino': 'Paradores (hotel)',
    'cerca/monasterio-de-santa-maria-xunqueira-de-espadanedo': 'Concello de Xunqueira de Espadanedo',
    'cerca/mirador-de-cadeiras': 'Concello de Sober',
    'cerca/mirador-de-santiorxo': 'Concello de Sober',
    'cerca/miradoiro-do-boqueirino': 'Concello de Sober',
    'cerca/mirador-de-soutochao': 'Concello de Sober',
    'cerca/embarcadero-de-la-diputacion-de-lugo-ponte-do-sil': 'Deputación de Lugo',
  };
  const management = operators[slug];
  const managementLabel = { es: 'Gestión', gl: 'Xestión', en: 'Operator' }[locale];
  const name = placeName(place, locale);
  const aboutTitle = { es: 'Sobre', gl: 'Sobre', en: 'About' }[locale] + ' ' + name;
  const managementSource =
    management === 'Concello de Sober' ? 'https://concellodesober.com/es/miradoiros/' :
    slug === 'cerca/museo-ferrocarril-galicia' ? 'https://convenios.xunta.gal/consultaconvenios/busqueda-convenio/convenio/2026-1376' :
    place.source;
  const fieldNotes = place.heritage?.[locale] ?? place[locale];
  const onsiteSteps = {
    es: { view: 'Sigue el acceso señalizado hasta el mirador y recorre la zona de observación.', heritage: 'Empieza por el exterior para identificar la entrada y las partes del conjunto.', dock: 'Localiza el muelle de tu billete y baja hasta la zona de espera.', museum: 'Empieza por el recorrido de exposición antes de detenerte en las piezas.', nature: 'Entra por el sendero o acceso señalizado y deja el paso libre en las paradas.' },
    gl: { view: 'Segue o acceso sinalizado ata o miradoiro e percorre a zona de observación.', heritage: 'Comeza polo exterior para identificar a entrada e as partes do conxunto.', dock: 'Localiza o peirao do billete e baixa ata a zona de espera.', museum: 'Comeza polo percorrido da exposición antes de parar nas pezas.', nature: 'Entra polo carreiro ou acceso sinalizado e deixa o paso libre nas paradas.' },
    en: { view: 'Follow the signed approach to the lookout and explore the viewing area.', heritage: 'Start outside to identify the entrance and the parts of the complex.', dock: 'Find the pier named on your ticket and continue down to the waiting area.', museum: 'Start with the exhibition route before looking closely at individual pieces.', nature: 'Take the marked path or entrance and keep it clear when you stop.' },
  };
  const kind = place.kind as keyof typeof advice;
  if (!place.existing) details.steps = [details.transport, onsiteSteps[locale][kind]];
  const observationStart = fieldNotes.lastIndexOf('. ', fieldNotes.length - 2);
  const observation = observationStart >= 0 ? fieldNotes.slice(observationStart + 2) : fieldNotes;
  const background = observationStart >= 0 ? fieldNotes.slice(0, observationStart + 1) : fieldNotes;
  const featuredPhoto = !place.existing && place.heritage ? observation : photo;
  return {
    ...place, name, aboutTitle, details, tips, photo: featuredPhoto, background, access, maps, directions, reviews,
    labels: l, management, managementLabel, managementSource, category: l[kind],
  };
}

export const NEW_NEARBY_TOPICS: TopicEntry[] = places.filter((p) => !p.existing).map((place) => {
  function content(locale: TopicLocale): TopicContent {
    const p = getNearbyPlace(place.slug, locale)!;
    const related = places
      .filter((other) => other.slug !== place.slug)
      .sort((a, b) => distance(a, place) - distance(b, place))
      .slice(0, 4)
      .map((other) => other.slug);
    return {
      h1: p.name,
      title: `${p.name} | Ribeira Sacra`,
      description: p[locale],
      intro: p[locale],
      sections: [],
      faq: p.details.questions.map((question, i) => ({
        question,
        answer: [p.details.transport, p.access, p.photo, p.tips, p.labels.reviews][i],
      })),
      related,
      updated: '',
    };
  }
  return { slug: place.slug, group: 'cerca', es: content('es'), gl: content('gl'), en: content('en') };
});

function distance(a: Place, b: Place) {
  return Math.hypot(a.geo[0] - b.geo[0], (a.geo[1] - b.geo[1]) * 0.74);
}
