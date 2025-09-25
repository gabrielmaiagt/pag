import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero: FC = () => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <section className="relative w-full pt-12 md:pt-24 lg:pt-32">
        {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="container relative mx-auto max-w-5xl px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
                Crie Páginas de Vendas com Firebase Sem Programar
            </h1>
            <p className="max-w-[700px] text-foreground/80 md:text-xl">
                Transforme sua ideia em um negócio online em menos de 1 dia. Nosso mini-curso te ensina o passo a passo para criar e publicar páginas de alta conversão, sem precisar de uma linha de código.
            </p>
            <div className="space-x-4">
                <Button asChild size="lg" className="bg-[#7DF9FF] text-black hover:bg-[#7DF9FF]/90 font-bold text-lg font-headline shadow-lg transform hover:scale-105 transition-transform">
                    <Link href="#oferta">Quero Meu Acesso por R$29,90</Link>
                </Button>
            </div>
            </div>
        </div>
        <div className="relative h-32"></div>
    </section>
  );
};

export default Hero;
