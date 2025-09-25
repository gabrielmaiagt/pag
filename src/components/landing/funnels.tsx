import type { FC } from 'react';
import { LayoutTemplate, HelpCircle, Gamepad2, Bot, FileText, Magnet } from 'lucide-react';

const funnels = [
  {
    icon: <LayoutTemplate className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Página de Vendas',
    description: 'A estrutura clássica para converter visitantes em clientes.',
  },
  {
    icon: <HelpCircle className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Quiz',
    description: 'Engaje e segmente seu público com perguntas interativas.',
  },
  {
    icon: <Gamepad2 className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Funil Gamificado',
    description: 'Use elementos de jogos para aumentar o envolvimento e a conversão.',
  },
  {
    icon: <Bot className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Typebot / Chat',
    description: 'Converse com seus leads e os qualifique de forma automática.',
  },
  {
    icon: <FileText className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Pré-sell (artigo curto)',
    description: 'Aqueça o público com conteúdo antes de apresentar a oferta.',
  },
  {
    icon: <Magnet className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Lead Magnet',
    description: 'Capture contatos oferecendo uma isca digital de valor.',
  },
];

const Funnels: FC = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-[-0.01em]">
              Tipos de funis que você vai aprender
            </h2>
            <p className="text-base text-[var(--muted)] mt-2">Do básico ao avançado, adaptado para o seu produto e seu público.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5 mt-10">
          {funnels.map((funnel) => (
            <div key={funnel.title} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 md:p-6 text-center flex flex-col items-center transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-4 inline-block">{funnel.icon}</div>
              <h3 className="font-semibold mb-1.5">{funnel.title}</h3>
              <p className="text-sm text-[var(--muted)] flex-grow">{funnel.description}</p>
            </div>
          ))}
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

export default Funnels;
