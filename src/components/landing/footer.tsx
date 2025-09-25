import type { FC } from 'react';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const Footer: FC = () => {
  return (
    <footer className="border-t border-white/10 py-8 text-white/60">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-sm">
            © {new Date().getFullYear()} Gabriel Maia. Todos os direitos reservados.
          </div>
          <div className="flex space-x-6 text-sm">
            <Link href="#" className="hover:text-white">
              Termos
            </Link>
            <Link href="#" className="hover:text-white">
              Suporte
            </Link>
          </div>
        </div>
        <div className="mt-8 max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-white/10">
                    <AccordionTrigger className="font-semibold hover:no-underline">Detalhes técnicos (opcional)</AccordionTrigger>
                    <AccordionContent className="pt-2 text-white/70">
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Publicação rápida</li>
                            <li>UTM preservada</li>
                            <li>Backredirect para o checkout</li>
                            <li>Botão para WhatsApp na página de obrigado</li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
