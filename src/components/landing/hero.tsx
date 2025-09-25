'use client';
import type { FC } from 'react';
import { CTAButton } from '@/components/cta-button';

const Hero: FC = () => {
  return (
    <section className="py-20 text-center md:py-32">
      <div className="container mx-auto max-w-6xl px-4">
        <h1 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
          Construa página de vendas e funis completos em menos de 1 dia.
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-base text-white/80 md:text-lg">
          Do seu jeito, com orientação simples. Você cria, publica e segue em frente — sem ferramentas engessadas.
        </p>
        <div className="mt-6">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold">
            R$ 29,90 • acesso imediato • garantia 7 dias
          </span>
        </div>
        <div className="mt-8">
          <CTAButton href="/backredirect">
            QUERO CONSTRUIR MINHA PÁGINA
          </CTAButton>
        </div>
        <p className="mt-4 text-sm text-white/60">
          Criação sem fricção. Hoje você publica. Amanhã você refina.
        </p>
      </div>
    </section>
  );
};

export default Hero;
