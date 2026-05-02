import Link from 'next/link';
import { Clock, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/services';
import { formatPrice } from '@/lib/utils';
import { Reveal } from '../Reveal';

const ICONS: Record<string, string> = {
  bano:       '🚿',
  corte:      '✂️',
  completa:   '⭐',
  stripping:  '🪮',
  deslanado:  '🌬️',
  'unas-oidos': '💅',
};

export function Services() {
  return (
    <section id="servicios" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">Servicios</span>
              <h2
                className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Cada servicio,<br />un resultado claro.
              </h2>
            </div>
            <Link
              href="/reservar"
              className="group flex items-center gap-2 text-sm font-semibold text-accent
                         hover:underline underline-offset-4 transition"
            >
              Ver disponibilidad
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 55}>
              <Link
                href={`/reservar?service=${s.id}`}
                className="group block rounded-2xl border border-black/[0.07] bg-white p-7
                           transition-all duration-300 hover:-translate-y-1
                           hover:border-accent/30 hover:shadow-[0_12px_40px_-12px_rgba(233,30,140,0.18)]"
                style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
              >
                <div className="flex items-start justify-between gap-2 mb-4">
                  <span className="text-2xl">{ICONS[s.id]}</span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#d4d4d4] transition-colors group-hover:text-accent mt-1"
                  />
                </div>
                <h3
                  className="text-lg font-semibold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {s.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">{s.benefit}</p>
                <p className="mt-2.5 text-sm text-[#737373] leading-relaxed">{s.description}</p>
                <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-5">
                  <span className="inline-flex items-center gap-1.5 text-sm text-[#a3a3a3]">
                    <Clock size={13} />
                    {s.duration} min
                  </span>
                  <span className="text-sm font-bold text-[#171717]">
                    desde {formatPrice(s.priceFrom)}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center text-sm text-[#a3a3a3]">
            El precio final depende del tamaño y estado del pelaje de tu perro.
            Consúltanos sin compromiso.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
