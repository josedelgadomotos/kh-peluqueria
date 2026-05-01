import { addMinutes, isBefore, setHours, setMinutes, setSeconds, startOfDay } from 'date-fns';

export const TZ = 'Europe/Madrid';
export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 19; // último fin de servicio
export const SLOT_STEP = 30;

export const isWeekend = (d: Date) => {
  const wd = d.getDay();
  return wd === 0 || wd === 6;
};

export const businessStart = (d: Date) =>
  setSeconds(setMinutes(setHours(startOfDay(d), OPEN_HOUR), 0), 0);

export const businessEnd = (d: Date) =>
  setSeconds(setMinutes(setHours(startOfDay(d), CLOSE_HOUR), 0), 0);

type Booking = { start_at: string; end_at: string; status: string };

export function generateSlots(date: Date, durationMin: number, bookings: Booking[]): string[] {
  if (isWeekend(date)) return [];
  const start = businessStart(date);
  const end = businessEnd(date);
  const slots: string[] = [];
  const now = new Date();

  const busy = bookings
    .filter((b) => b.status !== 'cancelled')
    .map((b) => ({ s: new Date(b.start_at).getTime(), e: new Date(b.end_at).getTime() }));

  let cursor = start;
  while (true) {
    const slotEnd = addMinutes(cursor, durationMin);
    if (isBefore(end, slotEnd) && slotEnd.getTime() !== end.getTime()) break;

    if (cursor.getTime() > now.getTime()) {
      const s = cursor.getTime();
      const e = slotEnd.getTime();
      const overlap = busy.some((b) => s < b.e && e > b.s);
      if (!overlap) slots.push(cursor.toISOString());
    }
    cursor = addMinutes(cursor, SLOT_STEP);
    if (!isBefore(cursor, end)) break;
  }
  return slots;
}
