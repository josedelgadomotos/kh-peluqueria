import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Usar system serif como display — cero dependencia externa, carga al instante
const displayFont = {
  variable: '--font-display',
  style: { fontFamily: "'Georgia', 'Times New Roman', serif" }
};

export const metadata: Metadata = {
  title: 'KH Peluquería Canina · Arganzuela, Madrid',
  description:
    'Peluquería canina profesional en Arganzuela, Madrid. 4.9★ con +300 reseñas. Reserva online tu cita en menos de 1 minuto.',
  openGraph: {
    title: 'KH Peluquería Canina · Madrid',
    description:
      'Tu perro, en las mejores manos de Madrid. Cuidado profesional, trato tranquilo y resultados que se notan.',
    type: 'website',
    locale: 'es_ES',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <style>{`
          :root { --font-display: 'Georgia', 'Times New Roman', serif; }
        `}</style>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
