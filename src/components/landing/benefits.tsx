import { Zap, Rocket, LayoutTemplate, DollarSign, Cpu, Clock } from 'lucide-react';
import type { FC } from 'react';

const benefits = [
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: 'Lance Rápido',
    description: 'Publique sua página de vendas e comece a vender em menos de 24 horas.',
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: 'Sem Código',
    description: 'Crie uma página profissional sem precisar escrever uma única linha de código.',
  },
  {
    icon: <LayoutTemplate className="h-8 w-8 text-primary" />,
    title: 'Templates Prontos',
    description: 'Use templates de alta conversão para acelerar ainda mais o seu processo.',
  },
  {
    icon: <DollarSign className="h-8 w-8 text-primary" />,
    title: 'Baixo Custo',
    description: 'Uma solução poderosa e acessível para validar sua ideia e realizar as primeiras vendas.',
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Firebase na Prática',
    description: 'Aprenda a usar o poder do Firebase para hospedar seus projetos de forma segura e escalável.',
  },
    {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'Economize Tempo',
    description: 'Deixe a programação de lado e foque no que realmente importa: seu negócio e suas vendas.',
  },
];

const Benefits: FC = () => {
  return (
    <section id="beneficios" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Transforme sua Ideia em Vendas
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Nosso mini-curso foi desenhado para ser rápido, prático e focado em resultados. Veja os benefícios que esperam por você.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 py-12 sm:grid-cols-2 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-start space-y-2 rounded-lg border bg-card p-6 shadow-sm transition-transform hover:scale-105 hover:shadow-lg">
              {benefit.icon}
              <h3 className="text-xl font-bold font-headline">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
