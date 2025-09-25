import { CheckCircle } from 'lucide-react';
import type { FC } from 'react';
import { CTAButton } from '../cta-button';

const items = [
  'Videoaulas diretas e práticas, sem enrolação.',
  'Passo a passo para montar sua página e funil do seu jeito.',
  'Textos-guia: headlines, bullets, FAQ e CTAs para adaptar.',
  'Boas práticas de layout e microdetalhes de conversão.',
  'Checklist de publicação (domínio, build, deploy).',
];

const WhatYouGet: FC = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-[-0.01em] mb-6">
            O que você leva
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {items.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-muted-foreground" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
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

export default WhatYouGet;
