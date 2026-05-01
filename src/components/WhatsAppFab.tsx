import { MessageCircle } from 'lucide-react';

const PHONE = '34638937441';

export function WhatsAppFab() {
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent('Hola, me gustaría reservar una cita para mi perro 🐶')}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:scale-[1.02]"
    >
      <MessageCircle size={18} />
      WhatsApp
    </a>
  );
}
