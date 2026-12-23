import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import type { Model04TimelineIcon } from '../icons/m04-timeline-icons.constant';

export type Model04TimelineSide = 'left' | 'right';

export interface Model04TimelineItem {
  time: string;
  icon: Model04TimelineIcon;
  side: Model04TimelineSide;
}

const reception = WEDDING_INFO.events.ceremony;
const couplePhotoAlt = `${WEDDING_INFO.couple.husbandName} y ${WEDDING_INFO.couple.wifeName}`;

export const MODEL_04_IDENTITY = {
  hero: {
    quote: WEDDING_INFO.quote.text,
    quoteReference: WEDDING_INFO.quote.reference,
    monogram: WEDDING_INFO.couple.monogram,
    title: WEDDING_INFO.couple.fullName,
    husbandName: WEDDING_INFO.couple.husbandName,
    wifeName: WEDDING_INFO.couple.wifeName,
    date: WEDDING_INFO.dates.displayDate,
    dateParts: {
      dayOfWeek: WEDDING_INFO.dates.dayOfWeek,
      day: WEDDING_INFO.dates.day,
      month: WEDDING_INFO.dates.month,
      year: WEDDING_INFO.dates.year,
    },
    husbandInitial: WEDDING_INFO.couple.husbandName.charAt(0),
    wifeInitial: WEDDING_INFO.couple.wifeName.charAt(0),
    parents: WEDDING_INFO.parents,
    photoAlt: couplePhotoAlt,
  },

  countdown: {
    targetDate: WEDDING_INFO.dates.weddingDate,
  },

  reception: {
    timeLabel: reception.timeLabel,
    title: reception.title.toLocaleUpperCase('es-CO'),
    place: reception.place.toLocaleUpperCase('es-CO'),
    address: reception.address,
    mapsUrl: reception.mapsUrl,
    photoAlt: couplePhotoAlt,
    closeupAlt: couplePhotoAlt,
  },

  timeline: [
    { time: '17:00', icon: 'reception', side: 'right' },
    { time: '17:30', icon: 'entrance', side: 'left' },
    { time: '18:00', icon: 'toast', side: 'right' },
    { time: '18:30', icon: 'dinner', side: 'left' },
    { time: '19:00', icon: 'party', side: 'right' },
  ] as const satisfies readonly Model04TimelineItem[],

  rsvp: {
    deadline: WEDDING_INFO.confirmation.deadlineShort,
  },

  closing: {
    photoAlt: couplePhotoAlt,
  },
} as const;
