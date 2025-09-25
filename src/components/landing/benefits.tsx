import type { FC } from 'react';
import { CTAButton } from '../cta-button';

const Benefits: FC = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-[-0.01em] mb-6">Por que assim é mais simples</h2>

        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          <div className="rounded-2xl border bg-card p-5 md:p-6 transition-transform duration-300 hover:-translate-y-1">
            <h3 className="font-semibold mb-1.5">Autoria total</h3>
            <p className="text-muted-foreground">Você decide o layout, a ordem das seções e o tom da página.</p>
          </div>

          <div className="rounded-2xl border bg-card p-5 md:p-6 transition-transform duration-300 hover:-translate-y-1">
            <h3 className="font-semibold mb-1.5">Clareza de estrutura</h3>
            <p className="text-muted-foreground">O que precisa estar ali para funcionar: hero, prova, oferta, FAQ e CTA.</p>
          </div>

          <div className="rounded-2xl border bg-card p-5 md:p-6 transition-transform duration-300 hover:-translate-y-1">
            <h3 className="font-semibold mb-1.5">Publicação rápida</h3>
            <p className="text-muted-foreground">Do zero ao “no ar” em poucas horas, sem depender de ninguém.</p>
          </div>

          <div className="rounded-2xl border bg-card p-5 md:p-6 transition-transform duration-300 hover:-translate-y-1">
            <h3 className="font-semibold mb-1.5">Pronto para tráfego</h3>
            <p className="text-muted-foreground">Página leve, mobile-first e CTA sempre visível.</p>
          </div>
        </div>

        <div className="mt-10 text-center">
            <CTAButton href="#comprar"
               className="h-12 px-7 rounded-2xl font-semibold
                          shadow-[0_10px_30px_-10px_hsl(var(--accent)/.4)]
                          bg-accent text-accent-foreground
                          hover:brightness-110 active:translate-y-[1px] transition">
              QUERO CONSTRUIR MINHA PÁGINA
            </CTAButton>
        </div>

      </div>
    </section>
  );
};

export default Benefits;
