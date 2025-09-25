'use client';
import type { FC } from 'react';

const Hero: FC = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent"></div>
      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-16 md:pt-24 pb-12 md:pb-16 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-[-0.02em]">
            Construa página de vendas e funis completos em menos de 1 dia.
          </h1>

          <p className="mt-4 md:mt-5 text-base md:text-lg text-[var(--muted)]">
            Do seu jeito, com orientação simples. Você cria, publica e segue em frente — sem ferramentas engessadas.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="px-3 py-1 rounded-full border border-[var(--border)]/70 text-[var(--muted)]">R$ 29,90</span>
            <span className="px-3 py-1 rounded-full border border-[var(--border)]/70 text-[var(--muted)]">acesso imediato</span>
            <span className="px-3 py-1 rounded-full border border-[var(--border)]/70 text-[var(--muted)]">garantia 7 dias</span>
          </div>

          <div className="mt-8">
            <a href="#comprar"
               className="inline-flex items-center justify-center h-12 px-7 rounded-2xl font-semibold
                          shadow-[0_10px_30px_-10px_rgba(34,211,238,.6)]
                          bg-[var(--accent)] text-[#042026]
                          hover:brightness-110 active:translate-y-[1px] transition">
              QUERO CONSTRUIR MINHA PÁGINA
            </a>
          </div>

          <p className="mt-3 text-sm text-[var(--muted)]">
            Criação sem fricção. Hoje você publica. Amanhã você refina.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
