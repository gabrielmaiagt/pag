import type { FC } from 'react';

const images = [
  {
    src: "https://images.unsplash.com/photo-1520977432201-b63e8ebc9d47?q=80&w=800&auto=format&fit=crop",
    alt: "Preview no celular"
  },
  {
    src: "https://images.unsplash.com/photo-1559028006-448665bd7c2f?q=80&w=800&auto=format&fit=crop",
    alt: "Página publicada"
  },
  {
    src: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=800&auto=format&fit=crop",
    alt: "Antes e Depois"
  },
  {
    src: "https://images.unsplash.com/photo-1583336663277-620dc1996580?q=80&w=800&auto=format&fit=crop",
    alt: "Botão funcionando"
  }
];

const Proof: FC = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6">Na prática</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((image, index) => (
            <figure key={index} className="relative overflow-hidden rounded-2xl border border-[var(--border)]">
              <img src={image.src}
                   alt={image.alt} className="h-40 md:h-44 w-full object-cover opacity-[.92]"></img>
              <figcaption className="absolute bottom-2 left-2 text-xs font-semibold
                                     bg-[var(--card)] backdrop-blur px-2.5 py-1 rounded-full border border-[var(--border)]">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-3 text-sm text-[var(--muted)] text-center md:text-left">Do zero ao ar em menos de 1 dia.</p>
      
        <div className="mt-10 text-center">
            <a href="#comprar"
               className="inline-flex items-center justify-center h-12 px-7 rounded-2xl font-semibold
                          shadow-[0_10px_30px_-10px_rgba(34,211,238,.6)]
                          bg-[var(--accent)] text-[#042026]
                          hover:brightness-110 active:translate-y-[1px] transition">
              QUERO CONSTRUIR MINHA PÁGINA
            </a>
        </div>

      </div>
    </section>
  );
};

export default Proof;
