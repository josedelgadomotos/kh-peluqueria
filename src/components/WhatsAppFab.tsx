import { MessageCircle } from 'lucide-react';

export function WhatsAppFab() {
  const url = `https://wa.me/34638937441?text=${encodeURIComponent('Hola, me gustaría reservar una cita para mi perro 🐶')}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full
                 bg-[#22C55E] px-5 py-3 text-sm font-semibold text-white
                 shadow-[0_8px_30px_-6px_rgba(34,197,94,0.6)]
                 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03]
                 hover:shadow-[0_12px_36px_-6px_rgba(34,197,94,0.7)]"
      style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
    >
      <MessageCircle size={17} />
      WhatsApp
    </a>
  );
}
