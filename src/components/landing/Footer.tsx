import { MapPin, Phone, Clock } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-black/[0.06] bg-white">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-3">
        {/* Brand */}
        <div>
          <div
            className="text-2xl font-bold text-[#171717]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            KH<span className="text-accent">.</span>
          </div>
          <p className="mt-3 text-sm text-[#737373] leading-relaxed">
            Peluquería canina profesional en Arganzuela, Madrid. Cuidado real para perros reales.
          </p>
          <p className="mt-4 text-xs text-[#a3a3a3]">
            Liderado por mujeres · LGBTQ+ friendly 🏳️‍🌈
          </p>
        </div>

        {/* Contacto */}
        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-3 text-[#525252]">
            <MapPin size={15} className="mt-0.5 shrink-0 text-accent" />
            <span>C. de Cáceres 48, Arganzuela, Madrid</span>
          </div>
          <div className="flex items-center gap-3 text-[#525252]">
            <Phone size={15} className="shrink-0 text-accent" />
            <a href="tel:638937441" className="hover:text-accent transition">638 93 74 41</a>
          </div>
          <div className="flex items-start gap-3 text-[#525252]">
            <Clock size={15} className="mt-0.5 shrink-0 text-accent" />
            <span>Lunes a Viernes · 10:00 – 19:00<br />Fines de semana cerrado</span>
          </div>
        </div>

        {/* Links */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#a3a3a3]">
            Acceso rápido
          </p>
          <ul className="space-y-3 text-sm text-[#525252]">
            <li><Link href="/reservar" className="hover:text-accent transition">Reservar cita</Link></li>
            <li><a href="/#servicios" className="hover:text-accent transition">Servicios y precios</a></li>
            <li><a href="/#proceso" className="hover:text-accent transition">Cómo trabajamos</a></li>
            <li>
              <a
                href="https://maps.google.com/?q=C.+de+Cáceres+48,+Arganzuela,+Madrid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition"
              >
                Cómo llegar →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-black/[0.06]">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-[#a3a3a3]">
          <span>© {new Date().getFullYear()} KH Peluquería Canina · Madrid</span>
          <Link href="/admin/login" className="hover:text-accent transition">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
