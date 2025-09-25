'use client';
import type { FC } from 'react';
import Image from 'next/image';
import { CTAButton } from '../cta-button';

const Hero: FC = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[800px] -translate-y-[40%] rounded-full bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/.15)_0%,transparent_50%)] pointer-events-none"></div>
      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-16 md:pt-24 pb-12 md:pb-16 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-[-0.02em]">
            Construa página de vendas e funis completos em menos de 1 dia.
          </h1>

          <p className="mt-4 md:mt-5 text-base md:text-lg text-muted-foreground">
            Do seu jeito, com orientação simples. Você cria, publica e segue em frente — sem ferramentas engessadas.
          </p>

          <div className="mt-8">
            <Image 
              src="https://i.postimg.cc/J7NXpJ4P/Chat-GPT-Image-25-de-set-de-2025-19-24-24.png"
              alt="Preview do produto"
              width={1024}
              height={209}
              className="rounded-lg border shadow-lg"
              priority
            />
          </div>

          <div className="mt-8">
            <CTAButton href="#comprar"
               className="h-12 px-7 rounded-2xl font-semibold
                          shadow-[0_10px_30px_-10px_hsl(var(--accent)/.4)]
                          bg-accent text-accent-foreground
                          hover:brightness-110 active:translate-y-[1px] transition">
              QUERO CONSTRUIR MINHA PÁGINA
            </CTAButton>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            Criação sem fricção. Hoje você publica. Amanhã você refina.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
