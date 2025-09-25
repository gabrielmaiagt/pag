import type { FC } from 'react';
import Link from 'next/link';

const Header: FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-900/80 backdrop-blur">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          Seu Nome
        </Link>
        <nav>
          <Link
            href="#comprar"
            className="rounded-lg px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/10"
          >
            Comprar
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
