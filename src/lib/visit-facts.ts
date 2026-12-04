import type { TopicLocale } from './topic-types';

type Localized = [es: string, gl: string, en: string];
type Details = { hours?: Localized; price?: Localized };

const guidedChurch: Details = {
  hours: ['Interior con guía oficial y cita previa.', 'Interior con guía oficial e cita previa.', 'Interior visits by appointment with an official guide.'],
  price: ['Consulta la tarifa de la visita al reservar con el guía.', 'Consulta a tarifa da visita ao reservar coa guía.', 'Ask the guide for the tour price when booking.'],
};

const facts: Record<string, Details> = {
  'monasterio-de-san-pedro-de-rocas': {
    hours: ['Octubre–marzo, martes a domingo, 10:30–13:45 y 16:00–18:00. Abril–septiembre, todos los días, 10:00–14:00 y 16:00–20:00.', 'Outubro–marzo, martes a domingo, 10:30–13:45 e 16:00–18:00. Abril–setembro, todos os días, 10:00–14:00 e 16:00–20:00.', 'October–March, Tuesday to Sunday, 10:30–13:45 and 16:00–18:00. April–September, daily, 10:00–14:00 and 16:00–20:00.'],
  },
  'monasterio-de-santa-maria-xunqueira-de-espadanedo': {
    hours: ['Noviembre–marzo: miércoles a sábado, 12:00, 13:00, 15:00 y 16:00. Domingo, 11:00, 15:00 y 16:00. Cierra lunes y martes.', 'Novembro–marzo: mércores a sábado, 12:00, 13:00, 15:00 e 16:00. Domingo, 11:00, 15:00 e 16:00. Pecha luns e martes.', 'November–March: Wednesday to Saturday at 12:00, 13:00, 15:00 and 16:00. Sunday at 11:00, 15:00 and 16:00. Closed Monday and Tuesday.'],
  },
  'rectoral-de-gundivos': { hours: ['Visita con reserva previa.', 'Visita con reserva previa.', 'Advance booking required.'] },
  'museo-ferrocarril-galicia': {
    hours: ['Miércoles a viernes, 11:00–14:00 y 16:00–19:00. Fin de semana, 10:00–14:00 y 15:00–19:00. Lunes y martes cerrado. Consulta los festivos.', 'Mércores a venres, 11:00–14:00 e 16:00–19:00. Fin de semana, 10:00–14:00 e 15:00–19:00. Luns e martes pechado. Consulta os festivos.', 'Wednesday to Friday, 11:00–14:00 and 16:00–19:00. Weekends, 10:00–14:00 and 15:00–19:00. Closed Monday and Tuesday. Check holiday hours.'],
    price: ['Entrada: adultos 4 €, niños 2 €. Visita guiada para grupos con reserva: adultos 5 €, niños 4 €.', 'Entrada: adultos 4 €, nenos 2 €. Visita guiada para grupos con reserva: adultos 5 €, nenos 4 €.', 'Admission: adults €4, children €2. Guided tour for pre-booked groups: adults €5, children €4.'],
  },
  'monasterio-santa-maria-de-montederramo': {
    hours: ['Visitas de mañana, de miércoles a domingo a las 11:00, 12:00 y 13:00. Cierre temporal a partir del 8 de diciembre de 2026.', 'Visitas de mañá, de mércores a domingo ás 11:00, 12:00 e 13:00. Peche temporal a partir do 8 de decembro de 2026.', 'Morning tours Wednesday to Sunday at 11:00, 12:00 and 13:00. Temporary closure from 8 December 2026.'],
    price: ['Entrada: 3 €.', 'Entrada: 3 €.', 'Admission: €3.'],
  },
  'monasterio-san-salvador-de-ferreira': {
    hours: ['De noviembre a marzo, visitas guiadas el viernes a las 16:30, el sábado a las 11:30 y 16:30 y el domingo a las 11:30.', 'De novembro a marzo, visitas guiadas o venres ás 16:30, o sábado ás 11:30 e 16:30 e o domingo ás 11:30.', 'November–March guided tours: Friday at 16:30, Saturday at 11:30 and 16:30, Sunday at 11:30.'],
    price: ['Iglesia y claustro: 2 €. Visita guiada: 5 €.', 'Igrexa e claustro: 2 €. Visita guiada: 5 €.', 'Church and cloister: €2. Guided visit: €5.'],
  },
  'iglesia-santa-maria-de-pesqueiras': guidedChurch,
  'iglesia-san-miguel-de-eire': guidedChurch,
  'iglesia-santo-estevo-de-atan': guidedChurch,
  'iglesia-san-fiz-de-cangas': guidedChurch,
  'iglesia-san-vicente-de-pombeiro': guidedChurch,
  'santa-cristina': {
    hours: ['Hasta el 8 de diciembre de 2026, martes a domingo de 10:00 a 17:00. Consulta las siguientes fechas en el calendario de visitas.', 'Ata o 8 de decembro de 2026, martes a domingo de 10:00 a 17:00. Consulta as seguintes datas no calendario de visitas.', 'Through 8 December 2026, Tuesday to Sunday from 10:00 to 17:00. See the visitor calendar for later dates.'],
    price: ['Entrada general: 2 €.', 'Entrada xeral: 2 €.', 'General admission: €2.'],
  },
  'museo-del-chocolate': {
    hours: ['Hasta el 8 de diciembre de 2026, jueves a domingo de 10:00 a 17:00. Consulta el calendario para fechas posteriores.', 'Ata o 8 de decembro de 2026, xoves a domingo de 10:00 a 17:00. Consulta o calendario para datas posteriores.', 'Through 8 December 2026, Thursday to Sunday, 10:00–17:00. See the visitor calendar for later dates.'],
    price: ['Entrada general: 2 €. Menores de 14 años, gratis.', 'Entrada xeral: 2 €. Menores de 14 anos, de balde.', 'General admission: €2. Children under 14 enter free.'],
  },
  'santo-estevo': {
    hours: ['Claustros: 11:00–17:00, último acceso a las 16:30. La iglesia abre de miércoles a domingo, 10:00–14:00 y 15:00–18:00, fuera de las visitas guiadas.', 'Claustros: 11:00–17:00, último acceso ás 16:30. A igrexa abre de mércores a domingo, 10:00–14:00 e 15:00–18:00, fóra das visitas guiadas.', 'Cloisters: 11:00–17:00, last admission at 16:30. The church opens Wednesday to Sunday, 10:00–14:00 and 15:00–18:00, outside guided tours.'],
    price: ['Claustros gratuitos. Visita guiada de la iglesia: 5 €.', 'Claustros de balde. Visita guiada da igrexa: 5 €.', 'Cloisters are free. Guided church tour: €5.'],
  },
  'castro-caldelas': {
    hours: ['Todos los días, 10:00–14:00 y 16:00–20:00.', 'Todos os días, 10:00–14:00 e 16:00–20:00.', 'Daily, 10:00–14:00 and 16:00–20:00.'],
    price: ['Entrada: 2 €. Visita guiada con reserva: 5 €.', 'Entrada: 2 €. Visita guiada con reserva: 5 €.', 'Admission: €2. Pre-booked guided tour: €5.'],
  },
  'mirador-de-castro': {
    hours: ['Acuerda el acceso con Camping Canón do Sil antes de ir.', 'Acorda o acceso co Camping Canón do Sil antes de ir.', 'Arrange access with Camping Canón do Sil before setting out.'],
  },
};

export function getVisitFacts(slug: string, kind: string, free: boolean, locale: TopicLocale) {
  const data = facts[slug.replace(/^cerca\//, '')];
  const i = { es: 0, gl: 1, en: 2 }[locale];
  const schedules: Record<string, Localized> = {
    view: ['Planifica la visita de día para ver el relieve y el camino de acceso.', 'Planea a visita de día para ver o relevo e o camiño de acceso.', 'Visit in daylight for a clear view of the terrain and approach.'],
    nature: ['Recorre la zona de día. Consulta las condiciones del sendero antes de salir.', 'Percorre a zona de día. Consulta as condicións do carreiro antes de saír.', 'Visit in daylight. Check trail conditions before setting out.'],
    dock: ['El embarque se organiza según la hora del billete.', 'O embarque organízase segundo a hora do billete.', 'Boarding follows the departure time on your ticket.'],
  };
  const calendar: Localized = ['Consulta el calendario del recinto antes de salir.', 'Consulta o calendario do recinto antes de saír.', 'Check the venue’s visitor calendar before setting out.'];
  const freeEntry: Localized = ['Entrada gratuita.', 'Entrada de balde.', 'Free admission.'];
  const priceByVisit: Localized = ['Consulta la tarifa de la modalidad que elijas en el enlace de visita.', 'Consulta a tarifa da modalidade que escollas na ligazón da visita.', 'Check the visitor link for the price of your chosen visit.'];
  const priceByBoat: Localized = ['Tarifa según operador, recorrido y salida.', 'Tarifa segundo o operador, a ruta e a saída.', 'Fares depend on the operator, route and departure.'];
  return {
    hours: data?.hours?.[i] ?? (schedules[kind] ?? calendar)[i],
    price: data?.price?.[i] ?? (free ? freeEntry : kind === 'dock' ? priceByBoat : priceByVisit)[i],
  };
}
