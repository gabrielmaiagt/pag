import type { FC } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Preciso saber programar para construir a página?',
    answer:
      'Não, o processo é guiado por instruções simples e texto claro. Você não vai escrever código do zero. A ideia é que você consiga criar, publicar e gerenciar sua página de forma autônoma, mesmo sem experiência técnica.',
  },
  {
    question: 'Posso integrar com meu checkout preferido (Kiwify, Hotmart, etc)?',
    answer:
      'Sim. O botão de compra pode apontar para qualquer link. Basta inserir a URL do seu checkout e a página de vendas estará conectada ao seu sistema de pagamento, seja ele qual for.',
  },
  {
    question: 'O que eu construir funciona em qualquer plataforma?',
    answer:
      'Sim. O resultado final é uma página web padrão, otimizada e leve. Ela pode ser publicada em qualquer serviço de hospedagem moderno (como Vercel, Netlify, ou Firebase Hosting), garantindo velocidade e compatibilidade.',
  },
  {
    question: 'Terei algum tipo de suporte se tiver dificuldades?',
    answer:
      'Sim. Você tem acesso a um canal de suporte individual por 7 dias para tirar dúvidas pontuais sobre o processo de criação e publicação da sua página. O objetivo é garantir que você não fique travado.',
  },
  {
    question: 'É fácil personalizar o visual da página?',
    answer:
      'Sim. A estrutura foi pensada para ser facilmente personalizável. Você poderá alterar cores, fontes e imagens seguindo instruções simples, sem precisar mergulhar em código complexo, para deixar a página com a cara da sua marca.',
  },
];

const whatsappLink = process.env.NEXT_PUBLIC_WHATSAPP_LINK || '#';

const Faq: FC = () => {
  return (
    <section className="w-full py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
         <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
                <Button asChild variant="outline" className="rounded-xl border-[var(--border)] bg-transparent hover:bg-white/5 hover:text-[var(--text)] text-[var(--muted)] transition-colors">
                    <Link href={whatsappLink} target='_blank' rel="noopener noreferrer">
                        <MessageCircle className="h-4 w-4 mr-2"/>
                        Dúvidas? Fale comigo no WhatsApp
                    </Link>
                </Button>
            </div>

            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Perguntas Frequentes
              </h2>
            </div>
            <div className="pt-8">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-[var(--border)]">
                    <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline text-[var(--text)]">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 text-base text-[var(--muted)]">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
