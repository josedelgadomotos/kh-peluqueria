import { Reveal } from '../Reveal';

const steps = [
  { n: '01', t: 'Reservas online', d: 'Eliges servicio, día y hora. Te llega confirmación al instante.' },
  { n: '02', t: 'Llegas relajada', d: 'Te recibimos sin esperas. Conocemos a tu perro antes de empezar.' },
  { n: '03', t: 'Trabajamos con calma', d: 'Sin prisas, sin estrés. Productos de calidad y técnica profesional.' },
  { n: '04', t: 'Sale espectacular', d: 'Limpio, peinado y feliz. Te explicamos cómo mantenerlo en casa.' }
];

export function Process() {
  return (
    <section id="proceso" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">Cómo trabajamos</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">Sin sorpresas. Sin estrés.</h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="rounded-2xl border border-black/5 p-6 transition-all duration-300 ease-smooth hover:bg-white">
                <div className="font-display text-3xl font-semibold text-accent">{s.n}</div>
                <h3 className="mt-3 font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-mute">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
