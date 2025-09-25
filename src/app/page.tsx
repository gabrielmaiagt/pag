import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import Benefits from '@/components/landing/benefits';
import WhatYouGet from '@/components/landing/what-you-get';
import Proof from '@/components/landing/proof';
import Faq from '@/components/landing/faq';
import FinalCta from '@/components/landing/final-cta';
import Footer from '@/components/landing/footer';
import StickyMobileCta from '@/components/landing/sticky-mobile-cta';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-900 text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <WhatYouGet />
        <Proof />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  );
}
