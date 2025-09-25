import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import Benefits from '@/components/landing/benefits';
import Offer from '@/components/landing/offer';
import Bonuses from '@/components/landing/bonuses';
import Faq from '@/components/landing/faq';
import Guarantee from '@/components/landing/guarantee';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Offer />
        <Benefits />
        <Bonuses />
        <Faq />
        <Guarantee />
      </main>
      <Footer />
    </div>
  );
}
