import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

export interface Model04CountdownLabels {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export const MODEL_04_INFO = {
  hero: {
    kicker: '¡NOS CASAMOS!',
  },

  countdown: {
    title: 'FALTAN',
    labels: {
      days: 'Dias',
      hours: 'Horas',
      minutes: 'Min',
      seconds: 'Seg',
    } satisfies Model04CountdownLabels,
  },

  reception: {
    mapsCta: 'Ver ubicación',
  },

  timeline: {
    title: 'Itinerario de Actividades',
    labels: {
      reception: 'Recepción',
      entrance: 'Entrada de Novios',
      toast: 'Brindis',
      dinner: 'Banquete',
      party: 'Fiesta',
    },
  },

  dressCode: WEDDING_INFO.sections.dressCode,
  gifts: WEDDING_INFO.sections.gifts,

  rsvp: {
    title: 'Confirmar Asistencia',
    text: 'Agradecemos que confirmes tu asistencia antes del',
    confirmButtonText: 'Confírmanos',
  },

  confirmationGuide: {
    title: 'No olvides confirmar tu asistencia',
    text: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirmButton: 'Confirmar asistencia',
    laterButton: 'Más tarde',
  },

  closing: {
    thankYou: 'Muchas Gracias!',
    message: 'Esperamos contar con su presencia',
  },
} as const;
