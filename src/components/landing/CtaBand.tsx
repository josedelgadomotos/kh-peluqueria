import Link from 'next/link';
import { Calendar, MessageCircle, Zap } from 'lucide-react';

export function CtaBand() {
  return (
    <section className="py-10">
      <div className="container-x">
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-10 sm:px-12"
          style={{
            background: 'linear-gradient(135deg, #FDF2F8 0%, #FFF0FA 50%, #FAF8F4 100%)',
            border: '1px solid rgba(233,30,140,0.15)',
          }}
        >
          {/* Decorative circle */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #E91E8C, transparent 70%)' }}
          />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap size={14} className="text-accent fill-accent" />
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Huecos limitados esta semana
                </p>
              </div>
              <h3
                className="text-2xl font-bold text-[#171717]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                ¿Reservamos la cita de tu perro?
              </h3>
              <p className="mt-1 text-sm text-[#737373]">
                Confirmación inmediata · Cancelación gratuita
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/reservar" className="btn-primary">
                <Calendar size={15} />
                Reservar online
              </Link>
              <a
                href="https://wa.me/34638937441"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
