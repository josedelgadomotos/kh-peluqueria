import { Star, Heart, ShieldCheck, Sparkles } from 'lucide-react';

const items = [
  { icon: Star,        label: '4.9★ en Google',    sub: '+300 reseñas verificadas' },
  { icon: Heart,       label: 'Sin estrés',         sub: 'Tu perro tranquilo siempre' },
  { icon: ShieldCheck, label: 'Profesionales',      sub: 'Años de experiencia real' },
  { icon: Sparkles,    label: 'LGBTQ+ friendly',    sub: 'Liderado por mujeres' },
];

export function SocialProof() {
  return (
    <section className="bg-white border-y border-black/[0.06]">
      <div className="container-x grid grid-cols-2 gap-px bg-black/[0.06] sm:grid-cols-4">
        {items.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex items-center gap-3.5 bg-white px-6 py-7">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FDF2F8] text-accent">
              <Icon size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold text-[#171717]">{label}</div>
              <div className="text-xs text-[#737373] mt-0.5">{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
