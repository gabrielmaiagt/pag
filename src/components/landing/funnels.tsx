import type { FC } from 'react';
import { LayoutTemplate, HelpCircle, Gamepad2, Bot, FileText, Magnet } from 'lucide-react';
import { CTAButton } from '../cta-button';

const funnels = [
  {
    icon: <LayoutTemplate className="h-6 w-6 text-muted-foreground" />,
    title: 'Página de Vendas',
    description: 'A estrutura clássica para converter visitantes em clientes.',
  },
  {
    icon: <HelpCircle className="h-6 w-6 text-muted-foreground" />,
    title: 'Quiz',
    description: 'Engaje e segmente seu público com perguntas interativas.',
  },
  {
    icon: <Gamepad2 className="h-6 w-6 text-muted-foreground" />,
    title: 'Funil Gamificado',
    description: 'Use elementos de jogos para aumentar o envolvimento e a conversão.',
  },
  {
    icon: <Bot className="h-6 w-6 text-muted-foreground" />,
    title: 'Typebot / Chat',
    description: 'Converse com seus leads e os qualifique de forma automática.',
  },
  {
    icon: <FileText className="h-6 w-6 text-muted-foreground" />,
    title: 'Pré-sell (artigo curto)',
    description: 'Aqueça o público com conteúdo antes de apresentar a oferta.',
  },
  {
    icon: <Magnet className="h-6 w-6 text-muted-foreground" />,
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
            <p className="text-base text-muted-foreground mt-2">Do básico ao avançado, adaptado para o seu produto e seu público.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5 mt-10">
          {funnels.map((funnel) => (
            <div key={funnel.title} className="rounded-2xl border bg-card p-5 md:p-6 text-center flex flex-col items-center transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-4 inline-block">{funnel.icon}</div>
              <h3 className="font-semibold mb-1.5">{funnel.title}</h3>
              <p className="text-sm text-muted-foreground flex-grow">{funnel.description}</p>
            </div>
          ))}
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

export default Funnels;
