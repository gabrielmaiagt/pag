import Image from 'next/image';
import type { FC } from 'react';

const placeholders = [
  {
    src: 'https://picsum.photos/seed/mobile-preview/400/800',
    alt: 'Preview no celular',
    hint: 'mobile preview',
  },
  {
    src: 'https://picsum.photos/seed/published-page/800/600',
    alt: 'Página publicada',
    hint: 'website screenshot',
  },
  {
    src: 'https://picsum.photos/seed/before-after/800/600',
    alt: 'Antes e Depois',
    hint: 'code editor',
  },
  {
    src: 'https://picsum.photos/seed/button-working/800/600',
    alt: 'Botão funcionando',
    hint: 'user interface',
  },
];

const Proof: FC = () => {
  return (
    <section className="py-12 md:py-24 bg-gray-900/50">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 gap-4">
          {placeholders.map((p, index) => (
            <div key={index} className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover"
                data-ai-hint={p.hint}
              />
               <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="text-white font-semibold bg-black/50 px-3 py-1 rounded-md">{p.alt}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-lg font-medium text-white/80">
          Do zero ao ar em menos de 1 dia.
        </p>
      </div>
    </section>
  );
};

export default Proof;
