'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center text-mute">Cargando…</main>}>
      <AdminLogin />
    </Suspense>
  );
}

function AdminLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') || '/admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = supabaseBrowser();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <main className="grid min-h-screen place-items-center bg-cream px-5">
      <form onSubmit={onSubmit} className="card w-full max-w-sm p-8">
        <h1 className="font-display text-2xl font-semibold">Admin · KH</h1>
        <p className="mt-1 text-sm text-mute">Accede para gestionar las reservas.</p>

        <div className="mt-6 space-y-4">
          <div className="field">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder=" " />
            <label>Email</label>
          </div>
          <div className="field">
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder=" " />
            <label>Contraseña</label>
          </div>
        </div>

        {error && <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

        <button type="submit" disabled={loading} className="btn-primary mt-6 w-full disabled:opacity-50">
          {loading ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}
