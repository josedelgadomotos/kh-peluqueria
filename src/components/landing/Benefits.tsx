import { Reveal } from '../Reveal';

const items = [
  {
    emoji: '🐾',
    title: 'Tu perro tranquilo',
    text: 'Trabajamos sin prisas y con cariño real. Nada de jaulas de espera, nada de voces altas. Solo calma.',
  },
  {
    emoji: '✂️',
    title: 'Acabados que se notan',
    text: 'Especialistas en caniche, bichón, yorkshire y pelo largo. Calidad visible al primer vistazo.',
  },
  {
    emoji: '📱',
    title: 'Reserva sin fricción',
    text: 'Eliges servicio, día y hora en menos de 1 minuto. Confirmación por email al instante.',
  },
];

export function Benefits() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <span className="label">Por qué elegirnos</span>
            <h2
              className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              No somos una peluquería más.
            </h2>
            <p className="mt-4 text-lg text-[#525252]">
              Somos el sitio donde tu perro está tranquilo, cuidado y tratado con cariño real.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <div className="card-hover h-full p-8">
                <div className="mb-5 text-3xl">{it.emoji}</div>
                <h3
                  className="text-xl font-semibold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {it.title}
                </h3>
                <p className="mt-3 text-[#525252] leading-relaxed">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
