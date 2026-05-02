'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#proceso',   label: 'Cómo trabajamos' },
  { href: '/#testimonios', label: 'Reseñas' },
  { href: '/#contacto',  label: 'Contacto' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-black/[0.06] shadow-sm'
            : 'bg-transparent'
        )}
        style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
      >
        <div className="container-x flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold text-[#171717] tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            KH<span className="text-accent">.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden gap-7 text-sm text-[#737373] md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-[#171717] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/reservar" className="btn-primary hidden sm:inline-flex">
              Reservar
            </Link>
            {/* Mobile menu button */}
            <button
              className="grid h-9 w-9 place-items-center rounded-lg text-[#525252]
                         hover:bg-black/5 transition md:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menú"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-30 bg-white pt-16">
          <nav className="container-x flex flex-col gap-1 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3.5 text-base font-medium text-[#525252]
                           hover:bg-black/[0.04] hover:text-[#171717] transition"
              >
                {l.label}
              </a>
            ))}
            <Link
              href="/reservar"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 w-full justify-center"
            >
              Reservar cita
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
