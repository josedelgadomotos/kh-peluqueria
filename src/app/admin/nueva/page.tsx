'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addDays, format, isWeekend, startOfDay } from 'date-fns';
import { Check } from 'lucide-react';
import { SERVICES } from '@/lib/services';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

const TIME_SLOTS = Array.from({ length: 19 }, (_, i) => {
  const h = Math.floor(i / 2) + 10;
  const m = (i % 2) * 30;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}).filter(t => t !== '19:00');

const AVAILABLE_DAYS = Array.from({ length: 21 }, (_, i) => {
  const d = addDays(startOfDay(new Date()), i + 1);
  return d;
}).filter(d => !isWeekend(d));

export default function NuevaReservaPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    customerName: '', customerEmail: '', customerPhone: '',
    dogName: '', dogBreed: '', notes: '',
    serviceId: '', date: '', time: ''
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const service = SERVICES.find(s => s.id === form.serviceId);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.serviceId || !form.date || !form.time) {
      setError('Completa servicio, fecha y hora.'); return;
    }
    setSaving(true); setError('');
    const startAt = new Date(`${form.date}T${form.time}:00`).toISOString();
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...form, startAt })
    });
    const json = await res.json();
    if (!res.ok) { setError(json.error ?? 'Error al guardar'); setSaving(false); return; }
    setSuccess(true);
    setTimeout(() => router.push('/admin/reservas'), 1500);
  }

  if (success) return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-100">
          <Check size={26} className="text-emerald-600" />
        </div>
        <h2 className="text-xl font-bold text-[#171717]">Reserva creada</h2>
        <p className="text-sm text-[#737373] mt-1">Redirigiendo a reservas…</p>
      </div>
    </div>
  );

  return (
    <div className="p-5 sm:p-8">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[#171717]">Nueva reserva</h1>
        <p className="text-sm text-[#737373] mt-0.5">Crea una reserva manual para un cliente.</p>
      </div>

      <form onSubmit={submit} className="max-w-2xl space-y-6">
        {/* Sección 1: Datos del cliente */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-[#E91E8C] border-b border-black/[0.06] pb-3">
            Datos del cliente
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombre completo *">
              <input required value={form.customerName} onChange={set('customerName')} />
            </Field>
            <Field label="Email *">
              <input type="email" required value={form.customerEmail} onChange={set('customerEmail')} />
            </Field>
            <Field label="Teléfono *">
              <input type="tel" required value={form.customerPhone} onChange={set('customerPhone')} />
            </Field>
          </div>
        </div>

        {/* Sección 2: Datos del perro */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-[#E91E8C] border-b border-black/[0.06] pb-3">
            Datos del perro
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombre del perro">
              <input value={form.dogName} onChange={set('dogName')} />
            </Field>
            <Field label="Raza">
              <input value={form.dogBreed} onChange={set('dogBreed')} />
            </Field>
          </div>
        </div>

        {/* Sección 3: Servicio y fecha */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-[#E91E8C] border-b border-black/[0.06] pb-3">
            Servicio y fecha
          </p>
          <div className="space-y-5">
            {/* Servicio */}
            <Field label="Servicio *">
              <select required value={form.serviceId} onChange={set('serviceId')}>
                <option value="">Selecciona un servicio…</option>
                {SERVICES.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {formatPrice(s.priceFrom)} · {s.duration} min
                  </option>
                ))}
              </select>
            </Field>

            {/* Fecha */}
            <div>
              <p className="mb-2 text-xs font-medium text-[#737373]">Fecha *</p>
              <div className="flex gap-2 flex-wrap">
                {AVAILABLE_DAYS.slice(0, 10).map(d => {
                  const val = format(d, 'yyyy-MM-dd');
                  const sel = form.date === val;
                  return (
                    <button
                      key={val} type="button"
                      onClick={() => { setForm(f => ({ ...f, date: val, time: '' })); }}
                      className={cn(
                        'rounded-xl px-3 py-2.5 text-center text-sm ring-1 transition-all min-w-[64px]',
                        sel ? 'bg-[#171717] text-white ring-[#171717]'
                            : 'bg-white text-[#525252] ring-black/10 hover:-translate-y-0.5'
                      )}
                    >
                      <div className="text-[10px] uppercase opacity-70">{format(d, 'EEE')}</div>
                      <div className="font-semibold">{format(d, 'd')}</div>
                      <div className="text-[10px] opacity-70">{format(d, 'MMM')}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hora */}
            {form.date && (
              <div>
                <p className="mb-2 text-xs font-medium text-[#737373]">Hora *</p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                  {TIME_SLOTS.map(t => (
                    <button
                      key={t} type="button"
                      onClick={() => setForm(f => ({ ...f, time: t }))}
                      className={cn(
                        'rounded-xl px-2 py-2 text-sm ring-1 transition-all',
                        form.time === t
                          ? 'bg-[#E91E8C] text-white ring-[#E91E8C] shadow-md'
                          : 'bg-white text-[#525252] ring-black/10 hover:-translate-y-0.5'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Notas + Submit */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.05]">
          <Field label="Notas especiales (opcional)">
            <textarea rows={3} value={form.notes} onChange={set('notes')} />
          </Field>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={saving}
            className="mt-5 w-full rounded-xl bg-[#E91E8C] py-4 text-sm font-semibold text-white
                       shadow-[0_8px_24px_-8px_rgba(233,30,140,0.5)]
                       hover:-translate-y-0.5 hover:bg-[#B81571] transition-all duration-200
                       disabled:opacity-50"
          >
            {saving ? 'Guardando…' : 'Confirmar reserva'}
          </button>
          <p className="mt-3 text-center text-xs text-[#a3a3a3]">
            Al reservar aceptas nuestra política de cancelación.
          </p>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactElement }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-[#737373]">{label}</label>
      <div className="[&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-black/10
                      [&_input]:bg-[#F5F0E8] [&_input]:px-4 [&_input]:py-3 [&_input]:text-sm
                      [&_input]:outline-none [&_input:focus]:border-[#E91E8C] [&_input:focus]:ring-2
                      [&_input:focus]:ring-[#E91E8C]/15
                      [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:border-black/10
                      [&_select]:bg-[#F5F0E8] [&_select]:px-4 [&_select]:py-3 [&_select]:text-sm
                      [&_select]:outline-none [&_select:focus]:border-[#E91E8C] [&_select:focus]:ring-2
                      [&_select:focus]:ring-[#E91E8C]/15
                      [&_textarea]:w-full [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-black/10
                      [&_textarea]:bg-[#F5F0E8] [&_textarea]:px-4 [&_textarea]:py-3 [&_textarea]:text-sm
                      [&_textarea]:outline-none [&_textarea:focus]:border-[#E91E8C] [&_textarea:focus]:ring-2
                      [&_textarea:focus]:ring-[#E91E8C]/15 [&_textarea]:resize-none">
        {children}
      </div>
    </div>
  );
}
