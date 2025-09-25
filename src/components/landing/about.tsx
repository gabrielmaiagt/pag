import type { FC } from 'react';
import Image from 'next/image';

const About: FC = () => {
  return (
    <section className="py-12 md:py-16 bg-[var(--card)]/30 border-y border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-8 max-w-4xl mx-auto">
          <Image
            src="https://picsum.photos/seed/gabriel/128/128"
            alt="Gabriel Maia"
            width={128}
            height={128}
            className="rounded-full flex-shrink-0 border-4 border-[var(--card)] shadow-lg"
            data-ai-hint="man portrait"
          />
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">
              Quem sou eu
            </h2>
            <div className="text-base text-[var(--muted)] space-y-4">
              <p>
                Sou Gabriel Maia, ajudo pessoas a criarem funis de alta conversão.
              </p>
              <p>
                Nos últimos 4 meses, subi diversas ofertas e testei formatos como quiz, typebot e páginas de venda — sempre com foco em velocidade e clareza, atualmente consigo criar funis em menos de 2 horas, e vou te ensinar o mesmo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
