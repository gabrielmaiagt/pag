import type { FC } from 'react';
import Link from 'next/link';

const Footer: FC = () => {
  return (
    <footer className="border-t border-[var(--border)] py-8 text-[var(--muted)]">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-sm">
            © {new Date().getFullYear()} Gabriel Maia. Todos os direitos reservados.
          </div>
          <div className="flex space-x-6 text-sm">
            <Link href="#" className="hover:text-[var(--text)]">
              Termos
            </Link>
            <Link href="#" className="hover:text-[var(--text)]">
              Suporte
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
