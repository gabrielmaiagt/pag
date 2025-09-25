import type { FC } from 'react';
import { CTAButton } from '@/components/cta-button';
import { Gift, Users, FileText, Check, ShieldCheck } from 'lucide-react';

const bonuses = [
  {
    icon: <Users className="h-6 w-6 text-muted-foreground" />,
    title: 'Comunidade Exclusiva',
    description: 'Acesso a um grupo para tirar dúvidas, receber feedback e fazer networking.',
    value: 'R$ 197,00',
  },
  {
    icon: <FileText className="h-6 w-6 text-muted-foreground" />,
    title: 'Templates de Copy',
    description: 'Modelos de textos persuasivos para headlines, CTAs e seções inteiras da sua página.',
    value: 'R$ 97,00',
  },
  {
    icon: <Gift className="h-6 w-6 text-muted-foreground" />,
    title: 'Checklist de Lançamento',
    description: 'Um guia prático para garantir que você não esqueceu de nada antes de publicar.',
    value: 'R$ 47,00',
  },
]

const FinalCta: FC = () => {
  return (
    <section id="comprar" className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">E de bônus, você ainda leva...</h2>
          <p className="mt-2 text-muted-foreground">Itens que aceleram seu resultado e te dão mais segurança.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-12">
          {bonuses.map((bonus) => (
            <div key={bonus.title} className="rounded-2xl border bg-card p-5 md:p-6 text-center transition-transform duration-300 hover:-translate-y-1">
               <div className="mb-3 inline-block bg-secondary p-2 rounded-full border">{bonus.icon}</div>
               <h3 className="text-base font-semibold text-foreground">{bonus.title}</h3>
               <p className="mt-1.5 text-sm text-muted-foreground h-16">{bonus.description}</p>
               <div className="mt-4">
                <span className="text-sm line-through text-muted-foreground/50">{bonus.value}</span>
                <p className="text-base font-semibold text-accent">Hoje: R$ 0,00</p>
               </div>
            </div>
          ))}
        </div>
        
        <div className="rounded-3xl border bg-card p-7 md:p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold">Construa sua própria página de vendas</h3>
          <p className="mt-2 text-muted-foreground">Acesso imediato para criar, publicar e seguir em frente. Hoje.</p>

          <div className="my-8 flex flex-col items-center justify-center gap-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">MAIS 3 BÔNUS EXCLUSIVOS:</p>
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-green-400" />
              <span>Comunidade Exclusiva</span>
            </div>
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-green-400" />
              <span>Templates de Copy</span>
            </div>
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-green-400" />
              <span>Checklist de Lançamento</span>
            </div>
          </div>

          <div className="text-4xl md:text-5xl font-extrabold tracking-[-0.02em]">R$ 29,90</div>
          <p className="text-sm text-muted-foreground mt-1">Pagamento único • Acesso vitalício</p>

          <CTAButton href="/backredirect"
             className="mt-7 h-12 px-7 rounded-2xl font-semibold
                    shadow-[0_10px_30px_-10px_hsl(var(--accent)/.4)]
                    bg-accent text-accent-foreground hover:bg-accent/90 transition">
            QUERO CONSTRUIR MINHA PÁGINA
          </CTAButton>
        </div>

        <div className="mt-8 rounded-2xl border bg-card p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
                <ShieldCheck className="h-16 w-16 text-accent opacity-80" />
            </div>
            <div className="text-center md:text-left">
                <h4 className="text-lg font-semibold text-foreground">Garantia Incondicional de 7 Dias</h4>
                <p className="mt-1 text-muted-foreground">
                    Você tem 7 dias para explorar o conteúdo. Se por qualquer motivo você não estiver satisfeito, basta pedir o reembolso e você receberá 100% do seu dinheiro de volta. Sem perguntas, sem burocracia.
                </p>
            </div>
        </div>

      </div>
    </section>
  );
};

export default FinalCta;
