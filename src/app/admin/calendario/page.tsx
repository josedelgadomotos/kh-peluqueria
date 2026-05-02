import { supabaseAdmin } from '@/lib/supabase/admin';
import { CalendarioClient } from './CalendarioClient';
import type { AdminBooking } from '../types';

export const dynamic = 'force-dynamic';

export default async function CalendarioPage() {
  // Traer 3 meses (anterior, actual, siguiente)
  const from = new Date(); from.setMonth(from.getMonth() - 1); from.setDate(1);
  const to   = new Date(); to.setMonth(to.getMonth() + 2);     to.setDate(0);

  const { data } = await supabaseAdmin()
    .from('bookings')
    .select('*')
    .gte('start_at', from.toISOString())
    .lte('start_at', to.toISOString())
    .order('start_at', { ascending: true });

  return <CalendarioClient bookings={(data ?? []) as AdminBooking[]} />;
}
