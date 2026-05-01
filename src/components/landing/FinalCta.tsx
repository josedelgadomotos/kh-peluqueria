import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export function FinalCta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-white sm:px-16 sm:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">
              Reserva la cita de tu perro en menos de 1 minuto.
            </h2>
            <p className="mt-5 text-white/70">
              Confirmación inmediata · Cancelación gratuita · Atendemos en español
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/reservar" className="btn-primary">Reservar ahora</Link>
              <a href="https://wa.me/34638937441" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <MessageCircle size={16} /> Pregúntanos por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
