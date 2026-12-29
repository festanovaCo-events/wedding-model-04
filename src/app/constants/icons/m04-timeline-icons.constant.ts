import DrinkIcon from '@hugeicons/core-free-icons/DrinkIcon';
import Restaurant01Icon from '@hugeicons/core-free-icons/Restaurant01Icon';
import SparklesIcon from '@hugeicons/core-free-icons/SparklesIcon';
import Table01Icon from '@hugeicons/core-free-icons/Table01Icon';
import WeddingIcon from '@hugeicons/core-free-icons/WeddingIcon';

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
