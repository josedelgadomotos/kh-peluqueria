import { supabaseAdmin } from '@/lib/supabase/admin';
import { AdminDashboard } from './AdminDashboard';
import type { AdminBooking } from './types';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const db = supabaseAdmin();

  // Todos los datos en paralelo
  const since = new Date();
  since.setDate(since.getDate() - 90);

  const [{ data: all }, { data: today }] = await Promise.all([
    db.from('bookings').select('*').gte('start_at', since.toISOString()).order('start_at', { ascending: true }),
    db.from('bookings').select('*')
      .gte('start_at', new Date(new Date().setHours(0,0,0,0)).toISOString())
      .lt('start_at',  new Date(new Date().setHours(23,59,59,999)).toISOString()),
  ]);

  return <AdminDashboard bookings={(all ?? []) as AdminBooking[]} todayBookings={(today ?? []) as AdminBooking[]} />;
}
