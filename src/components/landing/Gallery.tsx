import { Placeholder } from '../Placeholder';
import { Reveal } from '../Reveal';

export function Gallery() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">Resultados</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">Antes y después que hablan solos.</h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {[
            { t: 'Caniche · sesión completa', tone: 'pink' as const, span: 'col-span-2 row-span-2 aspect-square' },
            { t: 'Bichón · corte', tone: 'cream' as const, span: 'aspect-square' },
            { t: 'Yorkshire', tone: 'ink' as const, span: 'aspect-square' },
            { t: 'Pelo largo', tone: 'pink' as const, span: 'aspect-square' },
            { t: 'Stripping', tone: 'cream' as const, span: 'aspect-square' }
          ].map((p, i) => (
            <Reveal key={i} delay={i * 60} className={p.span}>
              <Placeholder label={p.t} tone={p.tone} className="h-full w-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
