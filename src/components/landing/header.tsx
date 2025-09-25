import type { FC } from 'react';
import Link from 'next/link';

const Header: FC = () => {
  return (
    <header className="w-full bg-transparent">
      <div className="max-w-5xl mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          Gabriel Maia
        </Link>
      </div>
    </header>
  );
};

export default Header;
