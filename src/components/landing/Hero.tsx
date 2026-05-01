import Link from 'next/link';
import { Star, MessageCircle } from 'lucide-react';
import { Placeholder } from '../Placeholder';

export function Hero() {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="animate-fadeUp">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-mute ring-1 ring-black/5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Abierto · L-V 10:00–19:00
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Tu perro,<br />
            en las mejores manos<br />
            de <span className="text-accent">Madrid</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
            Cuidado profesional, trato tranquilo y resultados que se notan desde la primera visita.
            En Arganzuela, llevamos años cuidando a perros como si fueran nuestros.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/reservar" className="btn-primary">Reservar cita</Link>
            <a
              href="https://wa.me/34638937441"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <MessageCircle size={16} /> Escríbenos por WhatsApp
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm text-mute">
              <b className="text-ink">4.9</b> · más de 300 reseñas en Google
            </span>
          </div>
        </div>

        <div className="relative animate-fadeUp" style={{ animationDelay: '120ms' }}>
          <Placeholder label="Foto principal · perro feliz" className="aspect-[4/5] w-full" tone="pink" />
          <div className="absolute -bottom-6 -left-6 hidden w-56 sm:block">
            <Placeholder label="Detalle 1" className="aspect-square" tone="cream" />
          </div>
          <div className="absolute -right-4 top-8 hidden w-44 sm:block">
            <Placeholder label="Detalle 2" className="aspect-square" tone="ink" />
          </div>
        </div>
      </div>
    </section>
  );
}
