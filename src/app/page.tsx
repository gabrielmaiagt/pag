import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import Benefits from '@/components/landing/benefits';
import WhatYouGet from '@/components/landing/what-you-get';
import Funnels from '@/components/landing/funnels';
import Proof from '@/components/landing/proof';
import Faq from '@/components/landing/faq';
import FinalCta from '@/components/landing/final-cta';
import Footer from '@/components/landing/footer';
import About from '@/components/landing/about';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <WhatYouGet />
        <Funnels />
        <Proof />
        <FinalCta />
        <About />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
