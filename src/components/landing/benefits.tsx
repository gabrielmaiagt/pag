import { Layout, Feather, Plane, Users } from 'lucide-react';
import type { FC } from 'react';

const benefits = [
  {
    icon: <Layout className="h-8 w-8 text-cyan-400" />,
    title: 'Autoria total',
    description: 'Você decide a ordem e o estilo da página.',
  },
  {
    icon: <Feather className="h-8 w-8 text-cyan-400" />,
    title: 'Clareza de estrutura',
    description: 'O que precisa estar ali para funcionar.',
  },
  {
    icon: <Plane className="h-8 w-8 text-cyan-400" />,
    title: 'Publicação rápida',
    description: 'Do zero ao “no ar” em poucas horas.',
  },
  {
    icon: <Users className="h-8 w-8 text-cyan-400" />,
    title: 'Pronto para tráfego',
    description: 'Leve, mobile-first e com CTA visível.',
  },
];

const Benefits: FC = () => {
  return (
    <section className="py-12 md:py-24 bg-gray-900/50">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tighter md:text-4xl">
            Por que assim é mais simples
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
              <div className="mb-4 inline-block">{benefit.icon}</div>
              <h3 className="text-lg font-bold">{benefit.title}</h3>
              <p className="mt-2 text-sm text-white/70">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
