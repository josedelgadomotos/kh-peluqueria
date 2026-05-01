import { supabaseAdmin } from '@/lib/supabase/admin';
import { AdminDashboard, type AdminBooking } from './AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const supabase = supabaseAdmin();
  const since = new Date();
  since.setDate(since.getDate() - 7);

  const { data } = await supabase
    .from('bookings')
    .select('*')
    .gte('start_at', since.toISOString())
    .order('start_at', { ascending: true });

  return <AdminDashboard initial={(data as AdminBooking[]) || []} />;
}
