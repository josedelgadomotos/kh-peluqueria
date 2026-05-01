'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-smooth',
        scrolled ? 'bg-cream/80 backdrop-blur-md border-b border-black/5' : 'bg-transparent'
      )}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">
          KH<span className="text-accent">.</span>
        </Link>
        <nav className="hidden gap-8 text-sm text-mute md:flex">
          <a href="/#servicios" className="hover:text-ink transition">Servicios</a>
          <a href="/#proceso" className="hover:text-ink transition">Cómo trabajamos</a>
          <a href="/#testimonios" className="hover:text-ink transition">Reseñas</a>
          <a href="/#contacto" className="hover:text-ink transition">Contacto</a>
        </nav>
        <Link href="/reservar" className="btn-primary">Reservar</Link>
      </div>
    </header>
  );
}
