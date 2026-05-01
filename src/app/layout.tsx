import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['500', '600', '700'] });

export const metadata: Metadata = {
  title: 'KH Peluquería Canina · Madrid',
  description: 'Tu perro, en las mejores manos de Madrid. Peluquería canina profesional en Arganzuela. Reserva online.',
  openGraph: {
    title: 'KH Peluquería Canina',
    description: 'Cuidado profesional, trato tranquilo y resultados que se notan desde la primera visita.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
