import { ACTIVE_THEME } from '../../themes/active-theme';
import {
  formatBannerDate,
  formatLongDate,
  formatModelDate,
} from '../../utils/wedding-datetime';

const HUSBAND_NAME = 'Carlos';
const WIFE_NAME = 'Camila';

const RECEPTION_START = '2026-12-19T17:00:00-05:00';
const CONFIRMATION_DEADLINE = '2026-12-05T23:59:59-05:00';

const RECEPTION_PLACE = 'Salón de Eventos Jardín';
const RECEPTION_ADDRESS = 'C. Aquiles Serdán 1633, Benito Juárez Nte, Coatzacoalcos, Veracruz';
const RECEPTION_MAPS_QUERY =
  'C. Aquiles Serdán 1633, Benito Juárez Nte, Coatzacoalcos, Veracruz';

/** Entrada: 'letter' abre una carta al hacer clic; 'heart' usa el loader del corazón. */
export type EntranceAnimation = 'heart' | 'letter';

function entranceAnimation(): EntranceAnimation {
  return 'letter';
}

const modelDate = formatModelDate(RECEPTION_START);

export const WEDDING_INFO = {
  entrance: entranceAnimation(),

  couple: {
    husbandName: HUSBAND_NAME,
    wifeName: WIFE_NAME,
    fullName: `${HUSBAND_NAME} & ${WIFE_NAME}`,
    monogram: `${HUSBAND_NAME.charAt(0)} | ${WIFE_NAME.charAt(0)}`,
  },

  confirmation: {
    deadline: CONFIRMATION_DEADLINE,
    deadlineLabel: formatLongDate(CONFIRMATION_DEADLINE),
    deadlineShort: '05 de diciembre',
  },

  dates: {
    bannerDate: formatBannerDate(RECEPTION_START),
    weddingDate: RECEPTION_START,
    displayDate: `${modelDate.dayOfWeek} ${modelDate.day} ${modelDate.month} ${modelDate.year}`,
    dayOfWeek: modelDate.dayOfWeek,
    day: modelDate.day,
    month: modelDate.month,
    year: modelDate.year,
  },

  quote: {
    text: 'Y sobre todas estas cosas, vístanse de amor, que es el vínculo perfecto',
    reference: 'Colosenses 3:14',
  },

  parents: {
    intro: 'Con nuestro amor, la bendición de Dios y la de nuestros padres:',
    nosotros: 'Nosotros',
    inviteHonor: 'Tenemos el honor de invitarte a celebrar nuestra unión en matrimonio',
    bride: {
      label: 'Padres de la novia',
      names: ['Milena Sanchez Loza', 'Pablo Martinez Gomez'],
    },
    groom: {
      label: 'Padres del novio',
      names: ['Yolanda Suarez Justiniano', 'Victor Valverde Antelo'],
    },
  },

  events: {
    ceremony: {
      title: 'Recepción',
      place: RECEPTION_PLACE,
      address: RECEPTION_ADDRESS,
      timeLabel: '17:00 HRS.',
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(RECEPTION_MAPS_QUERY)}`,
    },
  },

  music: {
    url: ACTIVE_THEME.assets.music,
    volume: 0.3,
    loop: true,
  },

  animations: ACTIVE_THEME.animations,

  sections: {
    gifts: {
      title: 'Sugerencia de Regalos',
      description:
        'El mejor regalo es tu presencia, pero si deseas tener un detalle con nosotros, les dejamos estas opciones:',
      envelopeLabel: 'Lluvia de sobres',
      transferLabel: 'Transferencia',
      bankDetails: ['AAAA BBBBB', 'CCCC DDDDD', 'EEEEEE'],
    },
    dressCode: {
      title: 'Código de Vestimenta',
      label: 'Semi formal',
      note: 'Con mucho cariño les pedimos evitar prendas en color blanco y beige.',
    },
  },
};
