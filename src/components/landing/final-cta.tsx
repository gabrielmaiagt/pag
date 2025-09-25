import type { FC } from 'react';
import { CTAButton } from '@/components/cta-button';

const FinalCta: FC = () => {
  return (
    <section id="comprar" className="py-20 md:py-32">
      <div className="container mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-xl font-semibold md:text-2xl">
          Construa sua própria página de vendas. Hoje.
        </h2>
        <div className="mt-6">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-lg font-semibold">
            R$ 29,90 • acesso imediato • garantia 7 dias
          </span>
        </div>
        <div className="mt-8">
          <CTAButton href="/backredirect">
            QUERO CONSTRUIR MINHA PÁGINA
          </CTAButton>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
