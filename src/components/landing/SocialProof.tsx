import { Star, Heart, ShieldCheck, Sparkles } from 'lucide-react';

const items = [
  { icon: Star, label: '4.9★ en Google', sub: 'más de 300 reseñas' },
  { icon: Heart, label: 'Trato cercano', sub: 'sin estrés para tu perro' },
  { icon: ShieldCheck, label: 'Profesionales', sub: 'años de experiencia' },
  { icon: Sparkles, label: 'LGBTQ+ friendly', sub: 'liderado por mujeres' }
];

export function SocialProof() {
  return (
    <section className="border-y border-black/5 bg-white/60">
      <div className="container-x grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
        {items.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent">
              <Icon size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold">{label}</div>
              <div className="text-xs text-mute">{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
