import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustBar } from '@/components/sections/TrustBar';
import { Benefits } from '@/components/sections/Benefits';
import { Process } from '@/components/sections/Process';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Pricing } from '@/components/sections/Pricing';
import { CallToAction } from '@/components/sections/CallToAction';

import { ContactForm } from '@/components/sections/ContactForm';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustBar />
        <Benefits />
        <Process />
        <Gallery />
        <Pricing />
        <Testimonials />
        <CallToAction />
        <ContactForm />
      </main>
    </>
  );
}
