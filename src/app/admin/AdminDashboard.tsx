'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { format, isToday, isFuture, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { CalendarDays, ListOrdered, PlusCircle, Globe, TrendingUp, Users, CheckCircle, Clock } from 'lucide-react';
import { cn, formatPrice, formatTime } from '@/lib/utils';
import { SERVICES } from '@/lib/services';
import type { AdminBooking } from './types';
import { STATUS_LABEL, STATUS_STYLE } from './types';

interface Props { bookings: AdminBooking[]; todayBookings: AdminBooking[]; }

export function AdminDashboard({ bookings, todayBookings }: Props) {
  const stats = useMemo(() => {
    const pending   = bookings.filter(b => b.status === 'pending').length;
    const completed = bookings.filter(b => b.status === 'completed').length;
    const revenue   = bookings
      .filter(b => b.status === 'confirmed' || b.status === 'completed')
      .reduce((s, b) => s + Number(b.price_from), 0);
    const clients   = new Set(bookings.map(b => b.customer_email)).size;
    return { pending, completed, revenue, clients, today: todayBookings.length, total: bookings.length };
  }, [bookings, todayBookings]);

  const upcoming = useMemo(() =>
    bookings
      .filter(b => b.status !== 'cancelled' && isFuture(parseISO(b.start_at)))
      .slice(0, 5),
    [bookings]
  );

  const topServices = useMemo(() => {
    const counts: Record<string, number> = {};
    bookings.forEach(b => { counts[b.service_name] = (counts[b.service_name] || 0) + 1; });
    const max = Math.max(...Object.values(counts), 1);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count, pct: Math.round((count / max) * 100) }));
  }, [bookings]);

  const kpis = [
    { label: 'Citas hoy',      value: stats.today,     icon: CalendarDays, color: 'text-blue-600',    bg: 'bg-blue-50' },
    { label: 'Pendientes',     value: stats.pending,   icon: Clock,        color: 'text-amber-600',   bg: 'bg-amber-50' },
    { label: 'Completadas',    value: stats.completed, icon: CheckCircle,  color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Ingresos est.',  value: formatPrice(stats.revenue), icon: TrendingUp, color: 'text-[#E91E8C]', bg: 'bg-[#FDF2F8]' },
    { label: 'Clientes únicos',value: stats.clients,   icon: Users,        color: 'text-violet-600',  bg: 'bg-violet-50' },
    { label: 'Total reservas', value: stats.total,     icon: ListOrdered,  color: 'text-[#525252]',   bg: 'bg-[#F5F0E8]' },
  ];

  return (
    <div className="p-5 sm:p-8 space-y-7">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#171717]">Dashboard</h1>
        <p className="text-sm text-[#737373] mt-0.5">Resumen del negocio · últimos 90 días</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="rounded-2xl bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
            <div className={cn('mb-3 grid h-9 w-9 place-items-center rounded-xl', bg)}>
              <Icon size={17} className={color} />
            </div>
            <div className="text-2xl font-bold text-[#171717]">{value}</div>
            <div className="text-xs text-[#a3a3a3] mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Two columns */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Próximas citas */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-[#171717]">Próximas citas</h2>
            <Link href="/admin/calendario" className="text-xs font-medium text-[#E91E8C] hover:underline">
              Ver calendario →
            </Link>
          </div>

          {upcoming.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#a3a3a3]">
              <CalendarDays size={28} className="mx-auto mb-2 opacity-30" />
              No hay próximas citas
            </div>
          ) : (
            <ul className="space-y-3">
              {upcoming.map(b => (
                <li key={b.id} className="flex items-start gap-3 rounded-xl p-3 hover:bg-[#F5F0E8] transition-colors">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E91E8C]/10 text-sm font-bold text-[#E91E8C]">
                    {b.customer_name[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[#171717] truncate">{b.customer_name}</div>
                    <div className="text-xs text-[#737373] truncate">
                      {b.service_name}{b.dog_name ? ` · ${b.dog_name}` : ''}
                    </div>
                    <div className="text-xs text-[#a3a3a3] mt-0.5">
                      {format(parseISO(b.start_at), "d MMM · HH:mm", { locale: es })}
                    </div>
                  </div>
                  <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1', STATUS_STYLE[b.status])}>
                    {STATUS_LABEL[b.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Servicios más solicitados */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
          <h2 className="font-semibold text-[#171717] mb-5">Servicios más solicitados</h2>
          {topServices.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#a3a3a3]">Sin datos aún</p>
          ) : (
            <ul className="space-y-4">
              {topServices.map(({ name, count, pct }) => (
                <li key={name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-[#171717]">{name}</span>
                    <span className="text-[#a3a3a3]">{count} reserva{count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F5F0E8] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#E91E8C] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Shortcuts */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { href: '/admin/calendario', icon: '📅', label: 'Ver calendario' },
          { href: '/admin/reservas',   icon: '📋', label: 'Todas las reservas' },
          { href: '/admin/nueva',      icon: '➕', label: 'Nueva reserva' },
          { href: '/',                 icon: '🌐', label: 'Ir a la web' },
        ].map(s => (
          <Link
            key={s.href}
            href={s.href}
            className="flex items-center gap-3 rounded-2xl bg-white p-5 text-sm font-medium text-[#525252]
                       shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]
                       hover:-translate-y-0.5 hover:text-[#171717] hover:shadow-md
                       transition-all duration-200"
          >
            <span className="text-xl">{s.icon}</span>
            {s.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
