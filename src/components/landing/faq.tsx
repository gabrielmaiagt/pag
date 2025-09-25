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
    <section className="w-full py-12 md:py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center mb-12">
            <Button asChild variant="outline" className="rounded-2xl border-white/20 hover:bg-white/10 hover:text-white">
                <Link href={whatsappLink} target='_blank' rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5 mr-2"/>
                    Dúvidas? Fale comigo no WhatsApp
                </Link>
            </Button>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tighter md:text-4xl">
            Perguntas Frequentes
          </h2>
        </div>
        <div className="pt-10">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pt-2 text-base text-white/70">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Faq;
