import {
  DrinkIcon,
  Restaurant01Icon,
  SparklesIcon,
  Table01Icon,
  WeddingIcon,
} from '@hugeicons/core-free-icons';

export const MODEL_04_TIMELINE_ICON_KEYS = [
  'reception',
  'entrance',
  'toast',
  'dinner',
  'party',
] as const;

export type Model04TimelineIcon = (typeof MODEL_04_TIMELINE_ICON_KEYS)[number];

export const MODEL_04_TIMELINE_ICONS: Record<Model04TimelineIcon, typeof Table01Icon> = {
  reception: Table01Icon,
  entrance: WeddingIcon,
  toast: DrinkIcon,
  dinner: Restaurant01Icon,
  party: SparklesIcon,
};
