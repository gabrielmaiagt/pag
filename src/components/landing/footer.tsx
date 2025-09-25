import type { FC } from 'react';
import Link from 'next/link';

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
      </div>
    </footer>
  );
};

export default Footer;
