import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { statusSchema } from '@/lib/schemas';

export const dynamic = 'force-dynamic';

async function requireAdmin() {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const parsed = statusSchema.safeParse(body?.status);
  if (!parsed.success) return NextResponse.json({ error: 'Estado no válido' }, { status: 400 });

  const { error } = await supabaseAdmin()
    .from('bookings')
    .update({ status: parsed.data })
    .eq('id', params.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const { error } = await supabaseAdmin().from('bookings').delete().eq('id', params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
