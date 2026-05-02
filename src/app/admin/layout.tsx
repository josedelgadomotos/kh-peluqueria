import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import { AdminShell } from './AdminShell';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect('/admin/login');
  return <AdminShell email={data.user.email ?? ''}>{children}</AdminShell>;
}
