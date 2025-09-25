import type { FC } from 'react';
import { CTAButton } from '@/components/cta-button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const FinalCta: FC = () => {
  return (
    <section id="comprar" className="py-20 md:py-24">
      <div className="container mx-auto max-w-2xl px-4">
        <Card className="rounded-2xl border-cyan-400/30 bg-white/5 shadow-lg backdrop-blur-xl transition-all hover:border-cyan-400/50">
          <CardHeader className="text-center pt-8">
            <CardTitle className="text-2xl md:text-3xl font-bold tracking-tight">Construa sua própria página de vendas</CardTitle>
            <CardDescription className="pt-2 text-base">Acesso imediato para criar, publicar e vender. Hoje.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="my-4">
              <span className="text-4xl font-extrabold text-white">R$ 29,90</span>
            </div>
            <p className="text-sm font-medium text-white/70">Pagamento único • Garantia de 7 dias</p>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 px-6 pb-8">
            <CTAButton href="/backredirect" className="w-full">
              QUERO CONSTRUIR MINHA PÁGINA
            </CTAButton>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
};

export default FinalCta;
