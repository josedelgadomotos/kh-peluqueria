import { NextResponse } from 'next/server';
import { addMinutes } from 'date-fns';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { getService } from '@/lib/services';
import { bookingSchema } from '@/lib/schemas';
import { isWeekend, businessStart, businessEnd } from '@/lib/slots';
import { sendBookingEmails } from '@/lib/email';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'JSON inválido' }, { status: 400 }); }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Datos no válidos', issues: parsed.error.flatten() }, { status: 400 });
  }
  const data = parsed.data;
  const service = getService(data.serviceId);
  if (!service) return NextResponse.json({ error: 'Servicio no válido' }, { status: 400 });

  const start = new Date(data.startAt);
  const end = addMinutes(start, service.duration);

  if (isWeekend(start)) return NextResponse.json({ error: 'Cerrado fines de semana' }, { status: 400 });
  if (start < businessStart(start) || end > businessEnd(start)) {
    return NextResponse.json({ error: 'Hora fuera de horario' }, { status: 400 });
  }
  if (start.getTime() < Date.now()) {
    return NextResponse.json({ error: 'No puedes reservar en el pasado' }, { status: 400 });
  }

  const supabase = supabaseAdmin();

  // Check de solapamiento
  const { data: overlap, error: ovErr } = await supabase
    .from('bookings')
    .select('id')
    .neq('status', 'cancelled')
    .lt('start_at', end.toISOString())
    .gt('end_at', start.toISOString())
    .limit(1);

  if (ovErr) return NextResponse.json({ error: ovErr.message }, { status: 500 });
  if (overlap && overlap.length > 0) {
    return NextResponse.json({ error: 'Ese hueco ya no está disponible' }, { status: 409 });
  }

  const { data: inserted, error } = await supabase
    .from('bookings')
    .insert({
      service_id: service.id,
      service_name: service.name,
      duration_min: service.duration,
      price_from: service.priceFrom,
      start_at: start.toISOString(),
      end_at: end.toISOString(),
      customer_name: data.customerName,
      customer_email: data.customerEmail,
      customer_phone: data.customerPhone,
      dog_name: data.dogName || null,
      dog_breed: data.dogBreed || null,
      notes: data.notes || null,
      status: 'pending'
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await sendBookingEmails({
    to: data.customerEmail,
    customerName: data.customerName,
    serviceName: service.name,
    startAt: start,
    priceFrom: service.priceFrom,
    durationMin: service.duration
  });

  return NextResponse.json({ ok: true, booking: inserted });
}
