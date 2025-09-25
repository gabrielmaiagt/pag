import type { FC } from 'react';

const Funnels: FC = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-[-0.01em] mb-2">
          Tipos de funis que você vai aprender
        </h2>
        <p className="text-sm text-[var(--muted)] mb-6">Do básico ao avançado, do seu jeito.</p>

        <ul className="grid md:grid-cols-2 gap-3 md:gap-4 text-base">
          <li className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">Página de Vendas</li>
          <li className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">Quiz</li>
          <li className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">Funil Gamificado</li>
          <li className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">Typebot / Chat</li>
          <li className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">Pré-sell (artigo curto)</li>
          <li className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">Lead Magnet</li>
        </ul>
      </div>
    </section>
  );
};

export default Funnels;
