import { CheckCircle, BookOpen, Layout, ShieldCheck } from 'lucide-react';
import type { FC } from 'react';

const items = [
  {
    icon: <Layout className="h-6 w-6 text-cyan-400" />,
    text: 'Passo a passo para montar sua página e funil do seu jeito.',
  },
  {
    icon: <BookOpen className="h-6 w-6 text-cyan-400" />,
    text: 'Textos-guia: headlines, bullets, FAQ e CTAs para adaptar.',
  },
  {
    icon: <CheckCircle className="h-6 w-6 text-cyan-400" />,
    text: 'Boas práticas de layout e microdetalhes de conversão.',
  },
  {
    icon: <CheckCircle className="h-6 w-6 text-cyan-400" />,
    text: 'Checklist de publicação (domínio, build, deploy).',
  },
];

const WhatYouGet: FC = () => {
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tighter md:text-4xl">
              O que você leva
            </h2>
            <ul className="mt-8 space-y-4">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">{item.icon}</div>
                  <span className="text-lg text-white/80">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-cyan-400/30 bg-white/5 p-6 text-center shadow-lg backdrop-blur">
            <ShieldCheck className="mx-auto h-10 w-10 text-cyan-400" />
            <p className="mt-4 font-semibold text-white">
              Se em 7 dias você não publicar sua página, reembolso total.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
