'use client';

import { useState, useMemo } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay,
         isSameDay, isToday, parseISO, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { cn, formatTime } from '@/lib/utils';
import type { AdminBooking } from '../types';
import { STATUS_LABEL, STATUS_STYLE } from '../types';

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export function CalendarioClient({ bookings }: { bookings: AdminBooking[] }) {
  const [month, setMonth] = useState(new Date());
  const [selected, setSelected] = useState<Date | null>(null);

  const days = useMemo(() => {
    const start = startOfMonth(month);
    const end   = endOfMonth(month);
    const cells = eachDayOfInterval({ start, end });

    // Padding inicial (lunes = 0)
    const startDay = (getDay(start) + 6) % 7;
    return { cells, pad: startDay };
  }, [month]);

  const countForDay = (d: Date) =>
    bookings.filter(b => b.status !== 'cancelled' && isSameDay(parseISO(b.start_at), d)).length;

  const selectedBookings = useMemo(() =>
    selected
      ? bookings
          .filter(b => isSameDay(parseISO(b.start_at), selected))
          .sort((a, b) => a.start_at.localeCompare(b.start_at))
      : [],
    [selected, bookings]
  );

  return (
    <div className="p-5 sm:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#171717]">Calendario</h1>
        <p className="text-sm text-[#737373] mt-0.5">Vista mensual · Selecciona un día para gestionar sus citas.</p>
      </div>

      <div className="rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05] overflow-hidden">
        {/* Navigation */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.06]">
          <button
            onClick={() => setMonth(m => subMonths(m, 1))}
            className="grid h-8 w-8 place-items-center rounded-lg hover:bg-[#F5F0E8] transition text-[#525252]"
          >
            <ChevronLeft size={17} />
          </button>
          <span className="text-sm font-semibold text-[#171717] capitalize">
            {format(month, 'MMMM yyyy', { locale: es })}
          </span>
          <button
            onClick={() => setMonth(m => addMonths(m, 1))}
            className="grid h-8 w-8 place-items-center rounded-lg hover:bg-[#F5F0E8] transition text-[#525252]"
          >
            <ChevronRight size={17} />
          </button>
        </div>

        {/* Grid */}
        <div className="p-4">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 mb-2">
            {WEEKDAYS.map(d => (
              <div key={d} className="py-2 text-center text-xs font-semibold uppercase tracking-wider text-[#a3a3a3]">
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 gap-1">
            {/* Padding */}
            {Array.from({ length: days.pad }).map((_, i) => <div key={`pad-${i}`} />)}

            {days.cells.map(day => {
              const count = countForDay(day);
              const sel   = selected && isSameDay(day, selected);
              const today = isToday(day);

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelected(sel ? null : day)}
                  className={cn(
                    'relative flex flex-col items-center rounded-xl py-2.5 text-sm transition-all duration-150',
                    sel   ? 'bg-[#E91E8C] text-white shadow-md'
                          : today ? 'bg-[#FDF2F8] text-[#E91E8C] font-bold'
                                  : 'hover:bg-[#F5F0E8] text-[#525252]'
                  )}
                >
                  <span className={cn('font-medium', today && !sel && 'font-bold')}>
                    {format(day, 'd')}
                  </span>
                  {count > 0 && (
                    <span className={cn(
                      'mt-1 flex h-5 min-w-[20px] items-center justify-center rounded-full text-[10px] font-bold px-1',
                      sel ? 'bg-white/25 text-white' : 'bg-[#E91E8C]/15 text-[#E91E8C]'
                    )}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Day detail */}
      <div className="rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05] p-6">
        {!selected ? (
          <div className="py-10 text-center text-sm text-[#a3a3a3]">
            <CalendarDays size={28} className="mx-auto mb-2 opacity-30" />
            Selecciona un día en el calendario para ver sus citas.
          </div>
        ) : (
          <>
            <h3 className="font-semibold text-[#171717] capitalize mb-4">
              {format(selected, "EEEE d 'de' MMMM", { locale: es })}
              <span className="ml-2 text-sm font-normal text-[#a3a3a3]">
                {selectedBookings.length} cita{selectedBookings.length !== 1 ? 's' : ''}
              </span>
            </h3>
            {selectedBookings.length === 0 ? (
              <p className="text-sm text-[#a3a3a3]">No hay citas para este día.</p>
            ) : (
              <ul className="space-y-3">
                {selectedBookings.map(b => (
                  <li key={b.id} className="flex items-start gap-4 rounded-xl border border-black/[0.07] p-4">
                    <div className="text-center shrink-0">
                      <div className="text-lg font-bold text-[#171717]">{formatTime(new Date(b.start_at))}</div>
                      <div className="text-xs text-[#a3a3a3]">{b.duration_min} min</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[#171717]">{b.customer_name}</div>
                      <div className="text-sm text-[#737373]">
                        {b.service_name}{b.dog_name ? ` · 🐾 ${b.dog_name}` : ''}
                        {b.dog_breed ? ` (${b.dog_breed})` : ''}
                      </div>
                      <div className="text-xs text-[#a3a3a3] mt-0.5">{b.customer_phone}</div>
                    </div>
                    <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1', STATUS_STYLE[b.status])}>
                      {STATUS_LABEL[b.status]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
