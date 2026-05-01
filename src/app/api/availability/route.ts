import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { getService } from '@/lib/services';
import { generateSlots, businessStart, businessEnd } from '@/lib/slots';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const serviceId = url.searchParams.get('serviceId');
  const dateStr = url.searchParams.get('date'); // YYYY-MM-DD
  if (!serviceId || !dateStr) {
    return NextResponse.json({ error: 'Faltan parámetros' }, { status: 400 });
  }
  const service = getService(serviceId);
  if (!service) return NextResponse.json({ error: 'Servicio no válido' }, { status: 400 });

  const [y, m, d] = dateStr.split('-').map(Number);
  const day = new Date(y, m - 1, d);

  const supabase = supabaseAdmin();
  const { data, error } = await supabase
    .from('bookings')
    .select('start_at, end_at, status')
    .gte('start_at', businessStart(day).toISOString())
    .lt('start_at', businessEnd(day).toISOString());

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const slots = generateSlots(day, service.duration, data || []);
  return NextResponse.json({ slots });
}
