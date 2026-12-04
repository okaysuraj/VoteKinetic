export function formatDate(value?: string | number | Date, includeTime = true): string {
  if (!value) return 'Not available';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not available';
  return includeTime ? date.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
    : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function humanize(value?: string): string {
  if (!value) return 'Not available';
  return value.replaceAll('_', ' ').toLowerCase().replace(/^\w/, letter => letter.toUpperCase());
}

/** Accept an unambiguous local date, optionally with a 24-hour time. */
export function parseLocalDateTime(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?$/.exec(value.trim());
  if (!match) return undefined;
  const [, year, month, day, hour = '00', minute = '00'] = match;
  const date = new Date(+year, +month - 1, +day, +hour, +minute);
  return date.getFullYear() === +year && date.getMonth() === +month - 1 && date.getDate() === +day && date.getHours() === +hour && date.getMinutes() === +minute ? date : undefined;
}
