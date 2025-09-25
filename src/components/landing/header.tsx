import type { FC } from 'react';
import Link from 'next/link';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';

const Header: FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-5xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center font-bold">
          <Logo className="h-6 w-6 text-primary" />
          <span className="ml-2 font-headline text-lg">Fastlane</span>
        </Link>
        <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
          <Link
            href="#beneficios"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Benefícios
          </Link>
          <Link
            href="#bonus"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Bônus
          </Link>
          <Link
            href="#faq"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            FAQ
          </Link>
        </nav>
        <Button asChild className="font-headline">
          <Link href="#oferta">Comprar Agora</Link>
        </Button>
      </div>
    </header>
  );
};

export default Header;
