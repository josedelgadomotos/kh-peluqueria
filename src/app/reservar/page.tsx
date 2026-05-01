import { Nav } from '@/components/Nav';
import { Footer } from '@/components/landing/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { Wizard } from '@/components/booking/Wizard';

export default function ReservarPage({ searchParams }: { searchParams: { service?: string } }) {
  return (
    <main>
      <Nav />
      <section className="pt-28 pb-20 sm:pt-32">
        <div className="container-x">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">Reserva online</p>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Reserva en menos de 1 minuto</h1>
            <p className="mt-3 text-mute">Confirmación inmediata · Cancelación gratuita</p>
          </div>
          <Wizard initialServiceId={searchParams.service} />
        </div>
      </section>
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
