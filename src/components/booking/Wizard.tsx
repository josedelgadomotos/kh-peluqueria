'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addDays, format, isWeekend, startOfDay } from 'date-fns';
import { Check, ChevronLeft, ChevronRight, Clock, Calendar as CalIcon, ShieldCheck } from 'lucide-react';
import { SERVICES, getService, type Service } from '@/lib/services';
import { bookingSchema, type BookingInput } from '@/lib/schemas';
import { cn, formatPrice, formatDateLong, formatTime } from '@/lib/utils';

const STEPS = ['Servicio', 'Fecha y hora', 'Tus datos', 'Confirmación'] as const;

export function Wizard({ initialServiceId }: { initialServiceId?: string }) {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState<string | undefined>(initialServiceId);
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ when: Date; service: Service } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const service = serviceId ? getService(serviceId) : undefined;

  const form = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
    defaultValues: {
      serviceId: serviceId || '',
      startAt: '',
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      dogName: '',
      dogBreed: '',
      notes: ''
    }
  });

  useEffect(() => {
    if (serviceId) form.setValue('serviceId', serviceId);
  }, [serviceId, form]);

  useEffect(() => {
    if (slot) form.setValue('startAt', slot);
  }, [slot, form]);

  const canNext = useMemo(() => {
    if (step === 0) return !!service;
    if (step === 1) return !!slot;
    return true;
  }, [step, service, slot]);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values)
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json.error || 'No se pudo completar la reserva');
        setSubmitting(false);
        return;
      }
      setDone({ when: new Date(values.startAt), service: service! });
    } catch {
      setSubmitError('Error de red. Inténtalo de nuevo.');
    } finally {
      setSubmitting(false);
    }
  });

  if (done) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <Check size={28} />
        </div>
        <h2 className="font-display text-3xl font-semibold">¡Reserva confirmada!</h2>
        <p className="mt-3 text-mute">Te hemos enviado los detalles por email.</p>
        <div className="mt-6 rounded-xl bg-cream p-5 text-left">
          <div className="text-sm text-mute">Servicio</div>
          <div className="font-semibold">{done.service.name}</div>
          <div className="mt-3 text-sm text-mute">Cuándo</div>
          <div className="font-semibold capitalize">
            {formatDateLong(done.when)} · {formatTime(done.when)}
          </div>
        </div>
        <a href="/" className="btn-ghost mt-8">Volver al inicio</a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Steps step={step} />
      <div className="card mt-8 p-6 sm:p-10">
        {step === 0 && <StepService selected={serviceId} onSelect={setServiceId} />}
        {step === 1 && service && (
          <StepDateTime
            service={service}
            date={date}
            setDate={(d) => { setDate(d); setSlot(null); }}
            slot={slot}
            setSlot={setSlot}
          />
        )}
        {step === 2 && service && (
          <StepDetails form={form} service={service} when={slot ? new Date(slot) : null} />
        )}
        {step === 3 && service && slot && (
          <StepConfirm
            service={service}
            when={new Date(slot)}
            values={form.getValues()}
            submit={onSubmit}
            submitting={submitting}
            error={submitError}
          />
        )}

        {step < 3 && (
          <div className="mt-10 flex items-center justify-between">
            <button
              type="button"
              onClick={prev}
              className={cn('inline-flex items-center gap-1 text-sm text-mute hover:text-ink transition', step === 0 && 'invisible')}
            >
              <ChevronLeft size={16} /> Atrás
            </button>
            <button
              type="button"
              onClick={async () => {
                if (step === 2) {
                  const ok = await form.trigger(['customerName', 'customerEmail', 'customerPhone']);
                  if (!ok) return;
                }
                next();
              }}
              disabled={!canNext}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continuar <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Steps({ step }: { step: number }) {
  return (
    <ol className="flex items-center justify-between gap-2">
      {STEPS.map((label, i) => {
        const active = i === step;
        const done = i < step;
        return (
          <li key={label} className="flex flex-1 items-center gap-3">
            <div
              className={cn(
                'grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold transition',
                done ? 'bg-accent text-white' : active ? 'bg-ink text-white' : 'bg-white text-mute ring-1 ring-black/10'
              )}
            >
              {done ? <Check size={14} /> : i + 1}
            </div>
            <span className={cn('hidden text-sm sm:block', active ? 'text-ink font-medium' : 'text-mute')}>{label}</span>
            {i < STEPS.length - 1 && <div className="ml-1 h-px flex-1 bg-black/10" />}
          </li>
        );
      })}
    </ol>
  );
}

function StepService({ selected, onSelect }: { selected?: string; onSelect: (id: string) => void }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold">¿Qué servicio quieres reservar?</h2>
      <p className="mt-2 text-mute">Elige el que mejor encaje. Podrás dejarnos cualquier detalle al final.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {SERVICES.map((s) => {
          const active = s.id === selected;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(s.id)}
              className={cn(
                'group rounded-2xl p-5 text-left ring-1 transition-all duration-300 ease-smooth',
                active ? 'bg-accent/5 ring-accent shadow-[0_8px_28px_-12px_rgba(233,30,140,0.45)]' : 'bg-white ring-black/10 hover:-translate-y-0.5 hover:shadow-md'
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold">{s.name}</span>
                <span className={cn('h-5 w-5 rounded-full border', active ? 'border-accent bg-accent' : 'border-black/20')}>
                  {active && <Check size={14} className="m-auto text-white" />}
                </span>
              </div>
              <p className="mt-1 text-sm text-accent">{s.benefit}</p>
              <div className="mt-4 flex items-center justify-between text-sm text-mute">
                <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {s.duration} min</span>
                <span className="font-semibold text-ink">desde {formatPrice(s.priceFrom)}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepDateTime({
  service,
  date,
  setDate,
  slot,
  setSlot
}: {
  service: Service;
  date: Date | null;
  setDate: (d: Date) => void;
  slot: string | null;
  setSlot: (s: string) => void;
}) {
  const [slots, setSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const days = useMemo(() => {
    const out: Date[] = [];
    const today = startOfDay(new Date());
    let i = 0;
    while (out.length < 14) {
      const d = addDays(today, i);
      if (!isWeekend(d)) out.push(d);
      i++;
      if (i > 60) break;
    }
    return out;
  }, []);

  useEffect(() => {
    if (!date) return;
    const ymd = format(date, 'yyyy-MM-dd');
    setLoading(true);
    fetch(`/api/availability?serviceId=${service.id}&date=${ymd}`)
      .then((r) => r.json())
      .then((d) => setSlots(d.slots || []))
      .finally(() => setLoading(false));
  }, [date, service.id]);

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold">Elige día y hora</h2>
      <p className="mt-2 text-mute">Mostramos solo huecos compatibles con {service.name.toLowerCase()} ({service.duration} min).</p>

      <div className="mt-6">
        <p className="mb-3 flex items-center gap-2 text-sm font-medium"><CalIcon size={14} /> Días disponibles</p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {days.map((d) => {
            const active = date && format(date, 'yyyy-MM-dd') === format(d, 'yyyy-MM-dd');
            return (
              <button
                key={d.toISOString()}
                type="button"
                onClick={() => setDate(d)}
                className={cn(
                  'min-w-[72px] rounded-xl px-3 py-3 text-center ring-1 transition-all duration-200',
                  active ? 'bg-ink text-white ring-ink' : 'bg-white text-ink ring-black/10 hover:-translate-y-0.5'
                )}
              >
                <div className="text-[10px] uppercase opacity-70">{format(d, 'EEE')}</div>
                <div className="text-lg font-semibold">{format(d, 'd')}</div>
                <div className="text-[10px] opacity-70">{format(d, 'MMM')}</div>
              </button>
            );
          })}
        </div>
      </div>

      {date && (
        <div className="mt-8">
          <p className="mb-3 text-sm font-medium">Horas disponibles · <span className="text-mute capitalize font-normal">{formatDateLong(date)}</span></p>
          {loading ? (
            <div className="text-sm text-mute">Cargando huecos…</div>
          ) : slots.length === 0 ? (
            <div className="rounded-xl bg-cream p-4 text-sm text-mute">No quedan huecos ese día. Prueba otro.</div>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {slots.map((s) => {
                const t = new Date(s);
                const active = slot === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={cn(
                      'rounded-xl px-3 py-2.5 text-sm ring-1 transition-all duration-200',
                      active ? 'bg-accent text-white ring-accent' : 'bg-white text-ink ring-black/10 hover:-translate-y-0.5'
                    )}
                  >
                    {formatTime(t)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Field({
  label, error, children
}: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="field">
      {children}
      <label>{label}</label>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function StepDetails({
  form, service, when
}: {
  form: ReturnType<typeof useForm<BookingInput>>;
  service: Service;
  when: Date | null;
}) {
  const { register, formState: { errors } } = form;
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold">Tus datos</h2>
      <p className="mt-2 text-mute">Solo lo imprescindible para confirmar la cita.</p>

      <div className="mt-2 mb-6 rounded-xl bg-cream p-4 text-sm">
        <span className="font-semibold">{service.name}</span>
        {when && <span className="text-mute"> · <span className="capitalize">{formatDateLong(when)}</span> · {formatTime(when)}</span>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tu nombre*" error={errors.customerName?.message}>
          <input type="text" {...register('customerName')} />
        </Field>
        <Field label="Email*" error={errors.customerEmail?.message}>
          <input type="email" {...register('customerEmail')} />
        </Field>
        <Field label="Teléfono*" error={errors.customerPhone?.message}>
          <input type="tel" {...register('customerPhone')} />
        </Field>
        <Field label="Nombre de tu perro" error={errors.dogName?.message}>
          <input type="text" {...register('dogName')} />
        </Field>
        <Field label="Raza" error={errors.dogBreed?.message}>
          <input type="text" {...register('dogBreed')} />
        </Field>
        <Field label="Notas (opcional)" error={errors.notes?.message}>
          <textarea rows={3} {...register('notes')} />
        </Field>
      </div>
    </div>
  );
}

function StepConfirm({
  service, when, values, submit, submitting, error
}: {
  service: Service;
  when: Date;
  values: BookingInput;
  submit: () => void;
  submitting: boolean;
  error: string | null;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold">Confirma tu reserva</h2>
      <p className="mt-2 text-mute">Revisa los datos antes de confirmar.</p>

      <div className="mt-6 grid gap-3 rounded-2xl bg-cream p-6 text-sm">
        <Row k="Servicio" v={service.name} />
        <Row k="Cuándo" v={`${formatDateLong(when)} · ${formatTime(when)}`} cap />
        <Row k="Duración" v={`${service.duration} min`} />
        <Row k="Precio desde" v={formatPrice(service.priceFrom)} />
        <div className="my-2 border-t border-black/10" />
        <Row k="Nombre" v={values.customerName} />
        <Row k="Email" v={values.customerEmail} />
        <Row k="Teléfono" v={values.customerPhone} />
        {values.dogName && <Row k="Perro" v={`${values.dogName}${values.dogBreed ? ` · ${values.dogBreed}` : ''}`} />}
        {values.notes && <Row k="Notas" v={values.notes} />}
      </div>

      <ul className="mt-6 space-y-2 text-sm text-mute">
        <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-emerald-600" /> Confirmación inmediata por email</li>
        <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-emerald-600" /> Cancelación gratuita</li>
      </ul>

      {error && <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="mt-8 flex items-center justify-end">
        <button onClick={submit} disabled={submitting} className="btn-primary disabled:opacity-50">
          {submitting ? 'Enviando…' : 'Confirmar reserva'}
        </button>
      </div>
    </div>
  );
}

function Row({ k, v, cap }: { k: string; v: string; cap?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-mute">{k}</span>
      <span className={cn('text-right font-medium', cap && 'capitalize')}>{v}</span>
    </div>
  );
}
