'use client';

import { useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Search, Trash2, Dog } from 'lucide-react';
import { cn, formatPrice, formatTime } from '@/lib/utils';
import type { AdminBooking, BookingStatus } from '../types';
import { STATUS_LABEL, STATUS_STYLE } from '../types';

export function ReservasClient({ initial }: { initial: AdminBooking[] }) {
  const [bookings, setBookings] = useState<AdminBooking[]>(initial);
  const [search, setSearch]     = useState('');
  const [statusF, setStatusF]   = useState('');
  const [dateF, setDateF]       = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return bookings.filter(b => {
      if (q && !b.customer_name.toLowerCase().includes(q) &&
               !b.service_name.toLowerCase().includes(q) &&
               !(b.dog_name ?? '').toLowerCase().includes(q)) return false;
      if (statusF && b.status !== statusF) return false;
      if (dateF && !b.start_at.startsWith(dateF)) return false;
      return true;
    });
  }, [bookings, search, statusF, dateF]);

  async function changeStatus(id: string, status: BookingStatus) {
    const prev = bookings;
    setBookings(bs => bs.map(b => b.id === id ? { ...b, status } : b));
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!res.ok) setBookings(prev);
  }

  async function remove(id: string) {
    if (!confirm('¿Eliminar esta cita? No se puede deshacer.')) return;
    const prev = bookings;
    setBookings(bs => bs.filter(b => b.id !== id));
    const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
    if (!res.ok) setBookings(prev);
  }

  return (
    <div className="p-5 sm:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#171717]">Todas las reservas</h1>
        <p className="text-sm text-[#737373] mt-0.5">Gestiona, filtra y actualiza el estado de las reservas.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-2xl bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a3a3]" />
          <input
            type="text"
            placeholder="Buscar cliente, servicio o perro..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] pl-9 pr-4 py-2.5 text-sm
                       focus:border-[#E91E8C] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/15"
          />
        </div>
        <select
          value={statusF}
          onChange={e => setStatusF(e.target.value)}
          className="rounded-xl border border-black/10 bg-[#F5F0E8] px-3 py-2.5 text-sm
                     focus:border-[#E91E8C] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/15"
        >
          <option value="">Todos los estados</option>
          <option value="pending">Pendiente</option>
          <option value="confirmed">Confirmada</option>
          <option value="completed">Completada</option>
          <option value="cancelled">Cancelada</option>
        </select>
        <input
          type="date"
          value={dateF}
          onChange={e => setDateF(e.target.value)}
          className="rounded-xl border border-black/10 bg-[#F5F0E8] px-3 py-2.5 text-sm
                     focus:border-[#E91E8C] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/15"
        />
        <div className="flex items-center text-sm font-medium text-[#737373] px-1">
          {filtered.length} reserva{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#F5F0E8]/60">
                {['Cliente', 'Servicio', 'Fecha', 'Perro', 'Teléfono', 'Estado', 'Acciones'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-[#a3a3a3]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.04]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-[#a3a3a3]">
                    No hay reservas con esos filtros.
                  </td>
                </tr>
              ) : filtered.map(b => (
                <tr key={b.id} className="hover:bg-[#F5F0E8]/50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-medium text-[#171717]">{b.customer_name}</div>
                    <div className="text-xs text-[#a3a3a3]">{b.customer_email}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-[#171717]">{b.service_name}</div>
                    <div className="text-xs text-[#a3a3a3]">{formatPrice(Number(b.price_from))}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-[#171717] capitalize">
                      {format(parseISO(b.start_at), 'd MMM yyyy', { locale: es })}
                    </div>
                    <div className="text-xs text-[#a3a3a3]">{formatTime(new Date(b.start_at))}</div>
                  </td>
                  <td className="px-5 py-4">
                    {b.dog_name ? (
                      <div className="flex items-center gap-1.5 text-[#525252]">
                        <Dog size={13} className="text-[#E91E8C]" />
                        <span>{b.dog_name}</span>
                        {b.dog_breed && <span className="text-xs text-[#a3a3a3]">({b.dog_breed})</span>}
                      </div>
                    ) : <span className="text-[#d4d4d4]">—</span>}
                  </td>
                  <td className="px-5 py-4">
                    <a href={`tel:${b.customer_phone}`} className="text-[#525252] hover:text-[#E91E8C] transition">
                      {b.customer_phone}
                    </a>
                  </td>
                  <td className="px-5 py-4">
                    <span className={cn('rounded-full px-2.5 py-1 text-xs font-semibold ring-1', STATUS_STYLE[b.status])}>
                      {STATUS_LABEL[b.status]}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <select
                        value={b.status}
                        onChange={e => changeStatus(b.id, e.target.value as BookingStatus)}
                        className="rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs
                                   focus:border-[#E91E8C] focus:outline-none"
                      >
                        <option value="pending">Pendiente</option>
                        <option value="confirmed">Confirmada</option>
                        <option value="completed">Completada</option>
                        <option value="cancelled">Cancelada</option>
                      </select>
                      <button
                        onClick={() => remove(b.id)}
                        className="grid h-7 w-7 place-items-center rounded-lg text-[#d4d4d4]
                                   hover:bg-red-50 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
