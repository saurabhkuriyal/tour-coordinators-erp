import { addDays, format, parseISO } from 'date-fns';

export function generateDateRange(startDateStr, days = 10) {
  const startDate = parseISO(startDateStr);
  const dates = [];
  for (let i = 0; i < days; i++) {
    const d = addDays(startDate, i);
    dates.push({
      dateStr: format(d, 'yyyy-MM-dd'),
      dayOfWeek: format(d, 'EEE'), // e.g. 'Mon'
      dayOfMonth: format(d, 'd'), // e.g. '15'
    });
  }
  return dates;
}
