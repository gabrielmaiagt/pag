import { ShieldCheck } from 'lucide-react';
import type { FC } from 'react';
import { Button } from '@/components/ui/button';

const Guarantee: FC = () => {
  return (
    <section id="garantia" className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <div className="rounded-lg border bg-card text-card-foreground shadow-lg p-8 md:p-12 text-center">
          <div className="flex justify-center mb-4">
            <ShieldCheck className="h-16 w-16 text-primary" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-headline mb-4">
            Garantia de Satisfação de 7 Dias
          </h2>
          <p className="text-muted-foreground mb-6 md:text-lg">
            Sua confiança é nossa prioridade. Se por qualquer motivo você não estiver 100% satisfeito com o curso nos primeiros 7 dias, basta nos enviar um e-mail e nós devolveremos seu dinheiro integralmente. Sem perguntas, sem burocracia. Risco zero para você.
          </p>
          <Button asChild size="lg" className="font-headline font-bold">
            <a href="#oferta">Quero Começar Sem Risco</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
