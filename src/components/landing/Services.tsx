import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { SERVICES } from '@/lib/services';
import { formatPrice } from '@/lib/utils';
import { Reveal } from '../Reveal';

export function Services() {
  return (
    <section id="servicios" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-accent">Servicios</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">Cada servicio, un resultado claro.</h2>
            </div>
            <Link href="/reservar" className="text-sm font-medium text-ink hover:text-accent transition">
              Ver disponibilidad →
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <Link
                href={`/reservar?service=${s.id}`}
                className="card group block h-full p-7 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">{s.name}</h3>
                  <ArrowRight className="text-mute transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" size={18} />
                </div>
                <p className="mt-2 text-accent text-sm font-medium">{s.benefit}</p>
                <p className="mt-3 text-sm text-mute">{s.description}</p>
                <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-5">
                  <span className="inline-flex items-center gap-1.5 text-sm text-mute">
                    <Clock size={14} /> {s.duration} min
                  </span>
                  <span className="text-sm font-semibold">desde {formatPrice(s.priceFrom)}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center text-sm text-mute">
            Especialistas en <b className="text-ink">caniche</b>, <b className="text-ink">bichón maltés</b>, <b className="text-ink">yorkshire</b> y razas de <b className="text-ink">pelo largo</b>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
