import type { FC } from 'react';
import { CTAButton } from '@/components/cta-button';
import { Gift, Users, FileText, Plus, Check } from 'lucide-react';

const bonuses = [
  {
    icon: <Users className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Comunidade Exclusiva',
    description: 'Acesso a um grupo para tirar dúvidas, receber feedback e fazer networking.',
    value: 'R$ 197,00',
  },
  {
    icon: <FileText className="h-6 w-6 text-[var(--muted)]" />,
    title: 'Templates de Copy',
    description: 'Modelos de textos persuasivos para headlines, CTAs e seções inteiras da sua página.',
    value: 'R$ 97,00',
  },
  {
    icon: <Gift className="h-6 w-6 text-[var(--muted)]" />,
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
          <p className="mt-2 text-[var(--muted)]">Itens que aceleram seu resultado e te dão mais segurança.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-12">
          {bonuses.map((bonus) => (
            <div key={bonus.title} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 md:p-6 text-center">
               <div className="mb-3 inline-block bg-gray-800 p-2 rounded-full border border-[var(--border)]">{bonus.icon}</div>
               <h3 className="text-base font-semibold text-[var(--text)]">{bonus.title}</h3>
               <p className="mt-1.5 text-sm text-[var(--muted)] h-16">{bonus.description}</p>
               <div className="mt-4">
                <span className="text-sm line-through text-[var(--muted)]/50">{bonus.value}</span>
                <p className="text-base font-semibold text-[var(--accent)]">Hoje: R$ 0,00</p>
               </div>
            </div>
          ))}
        </div>
        
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 md:p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold">Construa sua própria página de vendas</h3>
          <p className="mt-2 text-[var(--muted)]">Acesso imediato para criar, publicar e seguir em frente. Hoje.</p>

          <div className="my-8 flex flex-col items-center justify-center gap-4 text-[var(--muted)]">
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-green-400" />
              <span>Curso completo</span>
            </div>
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
          <p className="text-sm text-[var(--muted)] mt-1">Pagamento único • Acesso vitalício</p>

          <CTAButton href="/backredirect"
             className="mt-7 h-12 px-7 rounded-2xl font-semibold
                    shadow-[0_10px_30px_-10px_rgba(34,211,238,.6)]
                    bg-[var(--accent)] text-[#042026] hover:bg-[var(--accent)] hover:brightness-110 transition">
            QUERO CONSTRUIR MINHA PÁGINA
          </CTAButton>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[var(--muted)]">
            <svg width="18" height="18" viewBox="0 0 24 24" className="opacity-80"><path fill="currentColor" d="M12 1a11 11 0 1 0 11 11A11.013 11.013 0 0 0 12 1m-1 16l-5-5l1.41-1.41L11 13.17l6.59-6.59L19 8z"/></svg>
            Garantia incondicional de 7 dias
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
