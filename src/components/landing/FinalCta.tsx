import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';

export function FinalCta() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <div
          className="relative overflow-hidden rounded-3xl bg-[#171717] px-8 py-16 text-white
                     sm:px-16 sm:py-24"
        >
          {/* Glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(233,30,140,0.35), transparent 65%)' }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(233,30,140,0.15), transparent 65%)' }}
          />

          <div className="relative max-w-2xl">
            <span className="label mb-4 block" style={{ color: 'rgba(233,30,140,0.85)' }}>
              Reserva ahora
            </span>
            <h2
              className="text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Reserva la cita de tu perro en menos de 1 minuto.
            </h2>
            <p className="mt-5 text-lg text-white/60">
              Confirmación inmediata · Cancelación gratuita · L–V 10:00–19:00
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/reservar" className="btn-primary text-base px-8 py-4">
                Reservar ahora
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://wa.me/34638937441"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-base px-7 py-4"
              >
                <MessageCircle size={16} />
                Pregúntanos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
