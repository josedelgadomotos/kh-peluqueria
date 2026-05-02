import { Reveal } from '../Reveal';

// Sustituir src por rutas reales cuando haya fotos: /img/foto1.jpg etc.
// Por ahora usamos color blocks con tipografía — mucho mejor que gradientes genéricos.

const cards = [
  { label: 'Caniche · Sesión completa',   bg: '#171717', text: '#fff',     size: 'row-span-2 col-span-2' },
  { label: 'Bichón maltés · Corte',       bg: '#FDF2F8', text: '#E91E8C',  size: '' },
  { label: 'Yorkshire · Peinado',         bg: '#E91E8C', text: '#fff',     size: '' },
  { label: 'Pelo largo · Deslanado',      bg: '#FAF8F4', text: '#737373',  size: '' },
  { label: 'Stripping · Terrier',         bg: '#171717', text: '#fff',     size: '' },
];

export function Gallery() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">Resultados</span>
              <h2
                className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Resultados que<br />hablan solos.
              </h2>
            </div>
            <p className="text-sm text-[#a3a3a3] max-w-xs">
              Aquí irán las fotos reales del estudio.
              Coloca tus imágenes en <code className="bg-black/5 px-1.5 py-0.5 rounded text-xs">public/img/</code>
            </p>
          </div>
        </Reveal>

        {/* Grid de placeholders con diseño */}
        <div className="mt-12 grid grid-cols-3 grid-rows-2 gap-3 sm:gap-4" style={{ minHeight: 420 }}>
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 60} className={c.size}>
              <div
                className="flex h-full min-h-[140px] items-end rounded-2xl p-5 sm:p-6"
                style={{ background: c.bg }}
              >
                <span
                  className="text-xs font-semibold tracking-wide uppercase opacity-70"
                  style={{ color: c.text }}
                >
                  {c.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
