import { Star } from 'lucide-react';
import { Reveal } from '../Reveal';

const reviews = [
  {
    name: 'Lucía M.',
    since: 'Cliente desde 2022',
    text: 'Mi caniche vuelve a casa feliz y precioso cada vez. Trato cercano de verdad, no postureo.',
  },
  {
    name: 'Javier R.',
    since: 'Cliente desde 2021',
    text: 'Llevo a mi yorkshire desde hace dos años. Profesionales y siempre puntuales. Imposible irse a otro sitio.',
  },
  {
    name: 'Andrea P.',
    since: 'Cliente desde 2023',
    text: 'El sitio más tranquilo en el que he dejado a mi perro. Y los acabados son espectaculares.',
  },
  {
    name: 'Marcos L.',
    since: 'Cliente desde 2022',
    text: 'Reservar online es facilísimo. Llego, dejo al peque, y me lo entregan impecable.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">Reseñas reales</span>
              <h2
                className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Lo que dicen<br />quienes nos eligen.
              </h2>
            </div>
            <a
              href="https://www.google.com/maps/search/KH+Peluquería+Canina+Arganzuela+Madrid"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-accent hover:underline underline-offset-4"
            >
              Ver todas en Google →
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="card-hover h-full p-7">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-base leading-relaxed text-[#171717]">
                  "{r.text}"
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-black/5 pt-5">
                  <div
                    className="grid h-9 w-9 place-items-center rounded-full bg-accent text-white
                               text-xs font-bold"
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{r.name}</div>
                    <div className="text-xs text-[#a3a3a3]">{r.since}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
