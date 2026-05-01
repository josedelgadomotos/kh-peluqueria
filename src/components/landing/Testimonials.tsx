import { Star } from 'lucide-react';
import { Reveal } from '../Reveal';

const reviews = [
  {
    name: 'Lucía M.',
    text: 'Mi caniche vuelve a casa feliz y precioso cada vez. Trato cercano de verdad, no postureo.',
  },
  {
    name: 'Javier R.',
    text: 'Llevo a mi yorkshire desde hace dos años. Profesionales y siempre puntuales. Imposible irse a otro sitio.',
  },
  {
    name: 'Andrea P.',
    text: 'El sitio más tranquilo en el que he dejado a mi perro. Y los acabados son espectaculares.',
  },
  {
    name: 'Marcos L.',
    text: 'Reservar online es facilísimo. Llego, dejo al peque, y me lo entregan impecable.',
  }
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-accent">Reseñas reales</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">4.9★ con más de 300 opiniones.</h2>
            </div>
            <a href="https://www.google.com/search?q=KH+Peluquería+Canina+Madrid" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-accent transition">
              Ver en Google →
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="card h-full p-7">
                <div className="flex">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-relaxed">{r.text}</p>
                <p className="mt-4 text-sm font-medium text-mute">— {r.name}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
