import { CheckCircle } from 'lucide-react';
import type { FC } from 'react';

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
                <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-[var(--muted)]" />
                <span className="text-[var(--muted)]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 text-center">
            <a href="#comprar"
               className="inline-flex items-center justify-center h-12 px-7 rounded-2xl font-semibold
                          shadow-[0_10px_30px_-10px_rgba(34,211,238,.6)]
                          bg-[var(--accent)] text-[#042026]
                          hover:brightness-110 active:translate-y-[1px] transition">
              QUERO CONSTRUIR MINHA PÁGINA
            </a>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
