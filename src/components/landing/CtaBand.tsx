import Link from 'next/link';
import { Calendar, MessageCircle } from 'lucide-react';

export function CtaBand() {
  return (
    <section className="py-12">
      <div className="container-x">
        <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-accent">Huecos limitados esta semana</p>
            <h3 className="mt-1 font-display text-2xl font-semibold">¿Reservamos la cita de tu perro?</h3>
            <p className="mt-1 text-sm text-mute">Confirmación inmediata · Cancelación gratuita</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/reservar" className="btn-primary"><Calendar size={16} /> Reservar online</Link>
            <a href="https://wa.me/34638937441" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
