import { Nav } from '@/components/Nav';
import { Hero } from '@/components/landing/Hero';
import { SocialProof } from '@/components/landing/SocialProof';
import { Benefits } from '@/components/landing/Benefits';
import { Services } from '@/components/landing/Services';
import { CtaBand } from '@/components/landing/CtaBand';
import { Process } from '@/components/landing/Process';
import { Gallery } from '@/components/landing/Gallery';
import { Testimonials } from '@/components/landing/Testimonials';
import { FinalCta } from '@/components/landing/FinalCta';
import { Footer } from '@/components/landing/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <SocialProof />
      <Benefits />
      <Services />
      <CtaBand />
      <Process />
      <Gallery />
      <Testimonials />
      <FinalCta />
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
