'use client';
import type { FC } from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { CTAButton } from '../cta-button';
import React from 'react';
import Autoplay from "embla-carousel-autoplay"

const images = [
  {
    src: 'https://i.postimg.cc/yNNSvWd8/Captura-de-tela-2025-09-26-003816.png',
    alt: 'Exemplo de Página de Vendas 1',
  },
  {
    src: 'https://i.postimg.cc/qR0Y9P7z/Captura-de-tela-2025-09-26-003843.png',
    alt: 'Exemplo de Página de Vendas 2',
  },
  {
    src: 'https://i.postimg.cc/prc4M6B9/Captura-de-tela-2025-09-26-003901.png',
    alt: 'Exemplo de Página de Vendas 3',
  },
];

const Proof: FC = () => {
    const plugin = React.useRef(
      Autoplay({ delay: 2000, stopOnInteraction: true })
    )
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
            Veja o que você pode criar
          </h2>
          <p className="text-base text-muted-foreground">
            Páginas rápidas, bonitas e que convertem, prontas para receber tráfego.
          </p>
        </div>

        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/1">
                <div className="p-1">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1200}
                    height={750}
                    className="rounded-2xl border-2 border-border/10 shadow-lg"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:inline-flex" />
          <CarouselNext className="hidden md:inline-flex" />
        </Carousel>

        <div className="mt-12 text-center">
          <CTAButton
            href="#comprar"
            className="h-12 px-7 rounded-2xl font-semibold
                          shadow-[0_10px_30px_-10px_hsl(var(--accent)/.4)]
                          bg-accent text-accent-foreground
                          hover:brightness-110 active:translate-y-[1px] transition"
          >
            QUERO CONSTRUIR MINHA PÁGINA
          </CTAButton>
        </div>
      </div>
    </section>
  );
};

export default Proof;
