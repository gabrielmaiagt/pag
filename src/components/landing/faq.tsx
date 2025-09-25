import type { FC } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Preciso de algum conhecimento prévio?',
    answer: 'Absolutamente não! O curso foi feito para iniciantes completos. Vamos te guiar do zero absoluto até sua página de vendas no ar.',
  },
  {
    question: 'O que é Firebase?',
    answer: 'Firebase é uma plataforma do Google que oferece várias ferramentas para desenvolvimento de aplicativos e sites. Neste curso, vamos focar na sua funcionalidade de hospedagem, que é poderosa, segura e muito generosa no plano gratuito.',
  },
  {
    question: 'Terei algum custo além do curso?',
    answer: 'Para seguir o curso, não. O Firebase tem um plano gratuito excelente que é mais do que suficiente. O único custo opcional que você pode ter é a compra de um domínio próprio (ex: www.seunome.com), mas o curso ensina a publicar sua página mesmo sem um.',
  },
  {
    question: 'Em quanto tempo terei acesso ao curso?',
    answer: 'O acesso é imediato! Assim que seu pagamento for confirmado, você receberá um e-mail com todas as instruções para acessar o material do curso.',
  },
  {
    question: 'Por quanto tempo terei acesso?',
    answer: 'O acesso ao curso é vitalício. Você pode assistir às aulas no seu próprio ritmo, quantas vezes quiser, e também terá acesso a todas as futuras atualizações do curso.',
  },
];

const Faq: FC = () => {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Perguntas Frequentes
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
            Ainda tem dúvidas? Encontre aqui as respostas para as perguntas mais comuns.
          </p>
        </div>
        <div className="pt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-bold text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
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
