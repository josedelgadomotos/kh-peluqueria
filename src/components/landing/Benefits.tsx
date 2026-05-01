import { Reveal } from '../Reveal';

const items = [
  {
    title: 'Tu perro tranquilo',
    text: 'Trabajamos sin prisas y con cariño real. Nada de jaulas de espera ni voces altas.'
  },
  {
    title: 'Acabados que se notan',
    text: 'Especialistas en caniche, bichón, yorkshire y pelo largo. Calidad visible al primer vistazo.'
  },
  {
    title: 'Reservas sin fricción',
    text: 'Eliges servicio, día y hora online. Confirmación inmediata por email.'
  }
];

export function Benefits() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">Por qué KH</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">
              No es una peluquería más.
            </h2>
            <p className="mt-4 text-lg text-mute">
              Es el sitio donde tu perro está tranquilo, cuidado y tratado con cariño real.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <div className="card h-full p-7 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-accent text-white text-sm font-semibold">
                  {i + 1}
                </div>
                <h3 className="font-display text-xl font-semibold">{it.title}</h3>
                <p className="mt-3 text-mute">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
