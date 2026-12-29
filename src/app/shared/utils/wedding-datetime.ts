const TIME_ZONE = 'America/Bogota';

interface ZonedParts {
  year: number;
  month: number;
  day: number;
  weekday: string;
  monthName: string;
}

function readZonedParts(iso: string): ZonedParts {
  const date = new Date(iso);
  const values = new Map(
    new Intl.DateTimeFormat('es-CO', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );

  return {
    year: Number(values.get('year')),
    month: Number(
      new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'numeric' }).format(date),
    ),
    day: Number(values.get('day')),
    weekday: values.get('weekday') ?? '',
    monthName: values.get('month') ?? '',
  };
}

export function formatLongDate(iso: string): string {
  const parts = readZonedParts(iso);
  return `${parts.day} de ${parts.monthName} de ${parts.year}`;
}

export function formatBannerDate(iso: string): string {
  const parts = readZonedParts(iso);
  const day = String(parts.day).padStart(2, '0');
  const month = String(parts.month).padStart(2, '0');
  return `${day}.${month}.${parts.year}`;
}

export function formatModelDate(iso: string): {
  month: string;
  dayOfWeek: string;
  day: string;
  year: string;
} {
  const parts = readZonedParts(iso);
  return {
    month: parts.monthName.toLocaleUpperCase('es-CO'),
    dayOfWeek: parts.weekday.toLocaleUpperCase('es-CO'),
    day: String(parts.day),
    year: String(parts.year),
  };
}
