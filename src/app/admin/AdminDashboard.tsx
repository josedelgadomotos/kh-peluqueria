'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { format, isSameDay, startOfDay } from 'date-fns';
import { CalendarDays, Trash2, LogOut, Phone, Mail, Dog } from 'lucide-react';
import { cn, formatTime, formatPrice } from '@/lib/utils';
import { supabaseBrowser } from '@/lib/supabase/client';

export type AdminBooking = {
  id: string;
  service_name: string;
  duration_min: number;
  price_from: number;
  start_at: string;
  end_at: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  dog_name: string | null;
  dog_breed: string | null;
  notes: string | null;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
};

const STATUS_LABEL: Record<AdminBooking['status'], string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  completed: 'Completada',
  cancelled: 'Cancelada'
};
const STATUS_COLOR: Record<AdminBooking['status'], string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-blue-100 text-blue-800',
  cancelled: 'bg-zinc-200 text-zinc-600'
};

export function AdminDashboard({ initial }: { initial: AdminBooking[] }) {
  const router = useRouter();
  const [bookings, setBookings] = useState<AdminBooking[]>(initial);
  const [selectedDay, setSelectedDay] = useState<Date>(startOfDay(new Date()));

  const days = useMemo(() => {
    const set = new Set<string>();
    bookings.forEach((b) => set.add(format(new Date(b.start_at), 'yyyy-MM-dd')));
    set.add(format(new Date(), 'yyyy-MM-dd'));
    return Array.from(set).sort().map((s) => new Date(s));
  }, [bookings]);

  const dayBookings = bookings.filter((b) => isSameDay(new Date(b.start_at), selectedDay));

  async function updateStatus(id: string, status: AdminBooking['status']) {
    const prev = bookings;
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)));
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!res.ok) setBookings(prev);
  }

  async function remove(id: string) {
    if (!confirm('¿Eliminar la cita? Esta acción no se puede deshacer.')) return;
    const prev = bookings;
    setBookings(bookings.filter((b) => b.id !== id));
    const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
    if (!res.ok) setBookings(prev);
  }

  async function logout() {
    await supabaseBrowser().auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  const counters = useMemo(() => {
    const today = startOfDay(new Date());
    const todayCount = bookings.filter((b) => isSameDay(new Date(b.start_at), today)).length;
    const pending = bookings.filter((b) => b.status === 'pending').length;
    const upcoming = bookings.filter((b) => new Date(b.start_at) >= today && b.status !== 'cancelled').length;
    return { todayCount, pending, upcoming };
  }, [bookings]);

  return (
    <main className="min-h-screen bg-cream">
      <header className="border-b border-black/5 bg-white">
        <div className="container-x flex h-16 items-center justify-between">
          <div className="font-display text-xl font-semibold">KH<span className="text-accent">.</span> Admin</div>
          <button onClick={logout} className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink transition">
            <LogOut size={16} /> Salir
          </button>
        </div>
      </header>

      <div className="container-x py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Citas hoy" value={counters.todayCount} />
          <Stat label="Pendientes" value={counters.pending} />
          <Stat label="Próximas" value={counters.upcoming} />
        </div>

        <div className="mt-10">
          <div className="flex items-center gap-2 text-sm font-medium"><CalendarDays size={16} /> Calendario</div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            {days.map((d) => {
              const active = isSameDay(d, selectedDay);
              const count = bookings.filter((b) => isSameDay(new Date(b.start_at), d)).length;
              return (
                <button
                  key={d.toISOString()}
                  onClick={() => setSelectedDay(d)}
                  className={cn(
                    'min-w-[88px] rounded-xl px-3 py-3 text-center ring-1 transition',
                    active ? 'bg-ink text-white ring-ink' : 'bg-white text-ink ring-black/10 hover:-translate-y-0.5'
                  )}
                >
                  <div className="text-[10px] uppercase opacity-70">{format(d, 'EEE')}</div>
                  <div className="text-lg font-semibold">{format(d, 'd MMM')}</div>
                  <div className="text-[10px] opacity-70">{count} {count === 1 ? 'cita' : 'citas'}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {dayBookings.length === 0 ? (
            <div className="card p-8 text-center text-sm text-mute">No hay citas este día.</div>
          ) : (
            dayBookings.map((b) => (
              <div key={b.id} className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xl font-semibold">{formatTime(new Date(b.start_at))}</span>
                      <span className="text-sm text-mute">→ {formatTime(new Date(b.end_at))}</span>
                      <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', STATUS_COLOR[b.status])}>
                        {STATUS_LABEL[b.status]}
                      </span>
                    </div>
                    <div className="mt-2 font-medium">{b.service_name} · {formatPrice(Number(b.price_from))}</div>
                    <div className="mt-3 grid gap-1 text-sm text-mute sm:grid-cols-2">
                      <span><b className="text-ink">{b.customer_name}</b></span>
                      {b.dog_name && <span className="inline-flex items-center gap-1.5"><Dog size={14} /> {b.dog_name}{b.dog_breed ? ` · ${b.dog_breed}` : ''}</span>}
                      <a href={`tel:${b.customer_phone}`} className="inline-flex items-center gap-1.5 hover:text-ink"><Phone size={14} /> {b.customer_phone}</a>
                      <a href={`mailto:${b.customer_email}`} className="inline-flex items-center gap-1.5 hover:text-ink"><Mail size={14} /> {b.customer_email}</a>
                    </div>
                    {b.notes && <p className="mt-3 rounded-lg bg-cream p-3 text-sm">{b.notes}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <select
                      value={b.status}
                      onChange={(e) => updateStatus(b.id, e.target.value as AdminBooking['status'])}
                      className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    >
                      <option value="pending">Pendiente</option>
                      <option value="confirmed">Confirmada</option>
                      <option value="completed">Completada</option>
                      <option value="cancelled">Cancelada</option>
                    </select>
                    <button onClick={() => remove(b.id)} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition">
                      <Trash2 size={14} /> Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="card p-6">
      <div className="text-sm text-mute">{label}</div>
      <div className="mt-2 font-display text-4xl font-semibold">{value}</div>
    </div>
  );
}
