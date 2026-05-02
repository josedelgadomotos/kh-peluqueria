import Link from 'next/link';
import { Star, ArrowRight, MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F4] pt-24 pb-0 sm:pt-32">
      {/* Fondo decorativo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 70% 0%, rgba(233,30,140,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="container-x">
        <div className="grid items-end gap-0 lg:grid-cols-[1fr_380px]">

          {/* ── Contenido izquierdo ── */}
          <div className="pb-16 sm:pb-20">

            {/* Badge de reputación */}
            <div
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-black/8
                         bg-white px-4 py-2 text-sm shadow-sm"
            >
              <span className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span className="font-semibold text-[#171717]">4.9</span>
              <span className="text-[#737373]">·</span>
              <span className="text-[#737373]">+300 reseñas en Google</span>
            </div>

            {/* Headline principal */}
            <h1
              className="text-[clamp(2.6rem,6vw,5.5rem)] font-bold leading-[1.02] tracking-tight text-[#171717]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Tu perro,<br />
              en las mejores<br />
              <span
                className="relative inline-block"
                style={{
                  WebkitTextStroke: '0px',
                  color: '#E91E8C',
                }}
              >
                manos de Madrid.
              </span>
            </h1>

            {/* Subtítulo */}
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#525252]">
              Cuidado profesional, trato tranquilo y resultados que se notan
              desde la primera visita. En el corazón de Arganzuela.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/reservar" className="btn-primary text-base px-8 py-4">
                Reservar cita
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://wa.me/34638937441?text=Hola%2C%20me%20gustar%C3%ADa%20reservar%20una%20cita%20para%20mi%20perro%20%F0%9F%90%B6"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-base px-7 py-4"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>

            {/* Trust pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              {['Confirmación inmediata', 'Cancelación gratuita', 'Sin esperas'].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-medium
                             text-[#525252] ring-1 ring-black/8"
                >
                  ✓ {t}
                </span>
              ))}
            </div>
          </div>

          {/* ── Panel derecho — tarjeta de prueba social ── */}
          <div className="relative hidden lg:block self-end pb-16">
            <div
              className="rounded-3xl bg-[#171717] p-8 text-white"
              style={{ boxShadow: '0 24px 80px -16px rgba(0,0,0,0.35)' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white font-bold text-lg" style={{ fontFamily: 'var(--font-display)' }}>
                  KH
                </div>
                <div>
                  <div className="font-semibold text-sm">KH Peluquería Canina</div>
                  <div className="text-white/50 text-xs">Arganzuela, Madrid</div>
                </div>
              </div>

              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                "Mi caniche vuelve a casa feliz y precioso cada vez. Trato cercano de verdad, no postureo."
              </p>
              <div className="text-white/40 text-xs">— Lucía M. · hace 2 días</div>

              <div className="mt-6 border-t border-white/10 pt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>4.9</div>
                  <div className="text-white/40 text-xs mt-0.5">Nota media</div>
                </div>
                <div>
                  <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>300+</div>
                  <div className="text-white/40 text-xs mt-0.5">Reseñas</div>
                </div>
                <div>
                  <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>5★</div>
                  <div className="text-white/40 text-xs mt-0.5">Google</div>
                </div>
              </div>
            </div>

            {/* Decorative dot grid */}
            <div
              aria-hidden
              className="absolute -right-6 -top-6 h-32 w-32 opacity-[0.15]"
              style={{
                backgroundImage: 'radial-gradient(#E91E8C 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px',
              }}
            />
          </div>
        </div>

        {/* Barra inferior de logos/razas */}
        <div className="border-t border-black/6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium uppercase tracking-widest text-[#a3a3a3]">
              Especialistas en
            </p>
            <div className="flex flex-wrap gap-3">
              {['Caniche', 'Bichón maltés', 'Yorkshire', 'Pelo largo', 'Terrier'].map((r) => (
                <span
                  key={r}
                  className="rounded-full border border-black/8 bg-white px-4 py-1.5
                             text-xs font-medium text-[#525252]"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
