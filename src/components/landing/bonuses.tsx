import Image from 'next/image';
import type { FC } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Award, CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const bonusEbook = PlaceHolderImages.find(p => p.id === 'bonus-ebook');
const bonusTemplates = PlaceHolderImages.find(p => p.id === 'bonus-templates');

const bonuses = [
  {
    image: bonusEbook,
    title: 'E-book: Guia de Copy para Vendas',
    description: 'Aprenda técnicas de escrita persuasiva para convencer seus clientes.',
  },
  {
    image: bonusTemplates,
    title: 'Pack de Templates de Design',
    description: 'Componentes e seções prontas para você personalizar e usar em suas páginas.',
  },
];

const Bonuses: FC = () => {
  return (
    <section id="bonus" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium font-headline">
            Bônus Exclusivos
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Leve Mais por Menos
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Além do curso, você receberá acesso a materiais exclusivos para acelerar ainda mais seus resultados.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg">
                <Award className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2 font-headline">Checklist de Lançamento</h3>
                <p className="text-muted-foreground mb-4">Um passo a passo completo para garantir que sua página de vendas está perfeita antes de ir ao ar.</p>
                <ul className="text-left space-y-2">
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 shrink-0" /><span>Configuração de domínio</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 shrink-0" /><span>Otimização de SEO básica</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 shrink-0" /><span>Testes em múltiplos dispositivos</span></li>
                </ul>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg">
                <Award className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2 font-headline">Comunidade VIP</h3>
                <p className="text-muted-foreground mb-4">Acesso a um grupo exclusivo no Discord para tirar dúvidas, fazer networking e receber suporte.</p>
                 <ul className="text-left space-y-2">
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 shrink-0" /><span>Networking com outros empreendedores</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 shrink-0" /><span>Suporte direto da equipe</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 shrink-0" /><span>Conteúdos e dicas exclusivas</span></li>
                </ul>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Bonuses;
