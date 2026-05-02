'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, CalendarDays, ListOrdered, PlusCircle, Globe, LogOut, Menu, X, Scissors } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabaseBrowser } from '@/lib/supabase/client';

const NAV = [
  { href: '/admin',           label: 'Dashboard',    icon: LayoutDashboard },
  { href: '/admin/calendario',label: 'Calendario',   icon: CalendarDays },
  { href: '/admin/reservas',  label: 'Reservas',     icon: ListOrdered },
  { href: '/admin/nueva',     label: 'Nueva reserva',icon: PlusCircle },
];

export function AdminShell({ children, email }: { children: React.ReactNode; email: string }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const active = (href: string) =>
    href === '/admin' ? path === '/admin' : path.startsWith(href);

  async function logout() {
    await supabaseBrowser().auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  const sectionTitle = NAV.find(n => active(n.href))?.label ?? 'Admin';

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#E91E8C] text-white">
            <Scissors size={16} />
          </div>
          <div>
            <div className="text-sm font-bold text-white">KH Peluquería</div>
            <div className="text-xs text-white/40">Panel admin</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
              active(href)
                ? 'bg-[#E91E8C]/20 text-white'
                : 'text-white/50 hover:bg-white/8 hover:text-white/80'
            )}
          >
            <Icon size={17} className={active(href) ? 'text-[#E91E8C]' : ''} />
            {label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/40
                     hover:bg-white/8 hover:text-white/70 transition-all duration-150"
        >
          <Globe size={17} /> Volver a la web
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/40
                     hover:bg-red-500/10 hover:text-red-400 transition-all duration-150"
        >
          <LogOut size={17} /> Cerrar sesión
        </button>
        <div className="px-3 pt-2 text-xs text-white/25 truncate">{email}</div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F0E8]">
      {/* Sidebar desktop */}
      <aside className="hidden w-[260px] shrink-0 bg-[#18181B] md:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-[260px] bg-[#18181B]">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b border-black/[0.07] bg-white px-5 shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="grid h-8 w-8 place-items-center rounded-lg text-[#525252] hover:bg-black/5 md:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu size={18} />
            </button>
            <span className="text-sm font-semibold text-[#171717]">{sectionTitle}</span>
          </div>
          <div className="grid h-8 w-8 place-items-center rounded-full bg-[#E91E8C] text-xs font-bold text-white">
            A
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
