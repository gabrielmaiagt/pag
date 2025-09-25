import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const features = [
  'Acesso vitalício ao mini-curso completo',
  'Templates de página de vendas prontos para usar',
  'Hospedagem gratuita e segura com Firebase',
  'Suporte via comunidade exclusiva',
  'Aulas bônus sobre design e copy',
  'Checklist de lançamento',
];

const Offer: FC = () => {
  return (
    <section id="oferta" className="w-full -mt-32 pb-12 md:pb-24 lg:pb-32">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <Card className="shadow-2xl border-primary/20 border-2 transform-gpu transition-all hover:scale-[1.02] duration-300">
          <CardHeader className="text-center p-8">
            <CardTitle className="text-3xl font-bold font-headline">Oferta Especial de Lançamento</CardTitle>
            <CardDescription className="text-lg">
              Todo o conhecimento que você precisa para começar a vender online.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <div className="flex flex-col items-center justify-center space-y-6">
              <div className="text-center">
                <p className="text-sm uppercase text-muted-foreground">De <span className="line-through">R$97,00</span> por apenas</p>
                <p className="text-6xl font-bold font-headline text-primary">R$29,90</p>
                <p className="text-sm text-muted-foreground">Pagamento único. Sem mensalidades.</p>
              </div>

              <div className="w-full space-y-3">
                <h4 className="font-bold text-center">O que está incluso:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-muted-foreground">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
          <CardFooter className="p-8 pt-0">
            <Button asChild size="lg" className="w-full h-14 bg-[#7DF9FF] text-black hover:bg-[#7DF9FF]/90 font-bold text-xl font-headline shadow-lg transform hover:scale-105 transition-transform">
              <Link href="#">Comprar Agora</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
};

export default Offer;
