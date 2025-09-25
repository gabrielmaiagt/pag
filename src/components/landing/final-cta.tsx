import type { FC } from 'react';
import { CTAButton } from '@/components/cta-button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Gift, Users, FileText } from 'lucide-react';

const bonuses = [
  {
    icon: <Users className="h-8 w-8 text-cyan-400" />,
    title: 'Comunidade Exclusiva',
    description: 'Acesso a um grupo para tirar dúvidas, receber feedback e fazer networking.',
    value: 'R$ 197,00',
  },
  {
    icon: <FileText className="h-8 w-8 text-cyan-400" />,
    title: 'Templates de Copy',
    description: 'Modelos de textos persuasivos para headlines, CTAs e seções inteiras da sua página.',
    value: 'R$ 97,00',
  },
  {
    icon: <Gift className="h-8 w-8 text-cyan-400" />,
    title: 'Checklist de Lançamento',
    description: 'Um guia prático para garantir que você não esqueceu de nada antes de publicar.',
    value: 'R$ 47,00',
  },
]

const FinalCta: FC = () => {
  return (
    <section id="comprar" className="py-20 md:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-16 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-4xl">E de bônus, você ainda leva...</h2>
          <p className="mt-2 text-white/70">Itens que aceleram seu resultado e te dão mais segurança.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {bonuses.map((bonus) => (
            <div key={bonus.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
               <div className="mb-4 inline-block">{bonus.icon}</div>
               <h3 className="text-lg font-bold text-white">{bonus.title}</h3>
               <p className="mt-2 text-sm text-white/70 h-16">{bonus.description}</p>
               <div className="mt-4">
                <span className="text-sm line-through text-white/50">{bonus.value}</span>
                <p className="text-lg font-semibold text-cyan-400">Hoje: R$ 0,00</p>
               </div>
            </div>
          ))}
        </div>
        
        <div className="max-w-2xl mx-auto">
          <Card className="rounded-2xl border-cyan-400 bg-white/5 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition-all hover:border-cyan-400/80">
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-2xl md:text-3xl font-bold tracking-tight">Construa sua própria página de vendas</CardTitle>
              <CardDescription className="pt-2 text-base">Acesso imediato para criar, publicar e vender. Hoje.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="my-4">
                <span className="text-sm text-white/70">De <s className="line-through">R$ 341,00</s> por apenas:</span>
                <div className="text-4xl md:text-5xl font-extrabold text-white mt-2">R$ 29,90</div>
              </div>
              <p className="text-sm font-medium text-white/70">Pagamento único • Acesso vitalício</p>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 px-6 pb-8">
              <CTAButton href="/backredirect" className="w-full">
                QUERO CONSTRUIR MINHA PÁGINA
              </CTAButton>
            </CardFooter>
          </Card>
          <div className="mt-8 max-w-md mx-auto rounded-xl border border-white/10 bg-white/5 p-4 flex items-center gap-4">
            <ShieldCheck className="h-10 w-10 text-cyan-400 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white">Garantia Incondicional de 7 dias</h4>
              <p className="text-sm text-white/70">
                Se não publicar sua página, devolvo seu dinheiro. Sem perguntas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
