import { supabaseAdmin } from '@/lib/supabase/admin';
import { ReservasClient } from './ReservasClient';
import type { AdminBooking } from '../types';

export const dynamic = 'force-dynamic';

export default async function ReservasPage() {
  const { data } = await supabaseAdmin()
    .from('bookings')
    .select('*')
    .order('start_at', { ascending: false });

  return <ReservasClient initial={(data ?? []) as AdminBooking[]} />;
}
