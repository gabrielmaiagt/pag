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
    question: 'Preciso programar?',
    answer: 'Você vai criar com instruções simples.',
  },
  {
    question: 'Posso usar meu checkout preferido?',
    answer: 'Sim, você coloca a URL.',
  },
  {
    question: 'Funciona fora de qualquer ferramenta específica?',
    answer: 'Sim, o processo é adaptável.',
  },
  {
    question: 'Tem suporte?',
    answer: 'Suporte básico por 7 dias.',
  },
  {
    question: 'Posso personalizar o estilo?',
    answer: 'Sim, cores e tipografia são fáceis de alterar.',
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
