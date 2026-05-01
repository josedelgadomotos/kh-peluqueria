import { MapPin, Phone, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-black/5 bg-cream">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <div className="font-display text-xl font-semibold">KH<span className="text-accent">.</span> Peluquería Canina</div>
          <p className="mt-3 text-sm text-mute">Cuidado profesional con cariño real, en el corazón de Arganzuela.</p>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 text-accent" /> C. de Cáceres 48, Arganzuela, Madrid</div>
          <div className="flex items-start gap-3"><Phone size={16} className="mt-0.5 text-accent" /> 638 93 74 41</div>
          <div className="flex items-start gap-3"><Clock size={16} className="mt-0.5 text-accent" /> L–V 10:00 a 19:00 · Fines de semana cerrado</div>
        </div>
        <div className="text-sm">
          <a
            href="https://maps.google.com/?q=C.+de+Cáceres+48,+Arganzuela,+Madrid"
            target="_blank" rel="noopener noreferrer"
            className="inline-block rounded-xl bg-white px-4 py-3 ring-1 ring-black/5 hover:-translate-y-0.5 transition"
          >
            Cómo llegar →
          </a>
        </div>
      </div>
      <div className="border-t border-black/5">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-mute">
          <span>© {new Date().getFullYear()} KH Peluquería Canina</span>
          <span>Liderado por mujeres · LGBTQ+ friendly 🏳️‍🌈</span>
        </div>
      </div>
    </footer>
  );
}
