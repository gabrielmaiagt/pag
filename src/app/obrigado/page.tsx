import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ObrigadoPage() {
  const whatsappLink = process.env.NEXT_PUBLIC_WHATSAPP_LINK || '#';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white text-center p-4">
      <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
        Pronto!
      </h1>
      <p className="mt-4 text-base md:text-lg opacity-80 max-w-xl">
        Te enviei as instruções. Clique no botão abaixo para falar comigo e receber o acesso.
      </p>
      <div className="mt-8">
        <Button
          asChild
          className="inline-flex h-14 items-center justify-center rounded-2xl bg-cyan-400 px-8 py-4 text-lg font-semibold text-gray-900 shadow transition hover:scale-[1.02] hover:bg-cyan-400/90"
        >
          <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Receber Acesso no WhatsApp
          </Link>
        </Button>
      </div>
    </div>
  );
}
