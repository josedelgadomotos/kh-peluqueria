import { Reveal } from '../Reveal';

const steps = [
  {
    n: '01',
    t: 'Reservas en 1 minuto',
    d: 'Elige servicio, día y hora online. Confirmación inmediata por email.',
  },
  {
    n: '02',
    t: 'Llegas sin esperas',
    d: 'Te recibimos en tu hora exacta. Conocemos a tu perro antes de empezar.',
  },
  {
    n: '03',
    t: 'Trabajamos con calma',
    d: 'Sin prisas, sin estrés. Productos de calidad y técnica profesional.',
  },
  {
    n: '04',
    t: 'Sale espectacular',
    d: 'Limpio, peinado y feliz. Te explicamos cómo mantenerlo en casa.',
  },
];

export function Process() {
  return (
    <section id="proceso" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="max-w-xl">
            <span className="label">Cómo trabajamos</span>
            <h2
              className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Sin sorpresas.<br />Sin estrés.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 70}>
              <div
                className="group rounded-2xl border border-black/[0.07] bg-white p-7
                           transition-all duration-300 hover:border-accent/20 hover:shadow-sm"
              >
                <div
                  className="mb-4 text-4xl font-bold text-accent/20 transition-colors
                             group-hover:text-accent/40"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {s.n}
                </div>
                <h3 className="font-semibold text-[#171717]">{s.t}</h3>
                <p className="mt-2 text-sm text-[#737373] leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
