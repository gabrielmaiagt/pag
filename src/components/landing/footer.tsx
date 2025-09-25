import type { FC } from 'react';
import Link from 'next/link';
import Logo from '@/components/logo';

const Footer: FC = () => {
  return (
    <footer className="bg-muted py-8 text-muted-foreground">
      <div className="container mx-auto max-w-5xl px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center mb-4 md:mb-0">
          <Logo className="h-8 w-auto text-foreground" />
          <span className="ml-2 text-sm font-semibold text-foreground">Firebase Sales Page Fastlane</span>
        </div>
        <p className="text-sm text-center">
          © {new Date().getFullYear()} Firebase Sales Page Fastlane. Todos os direitos reservados.
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="text-xs hover:underline underline-offset-4">
              Termos de Serviço
            </Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4">
              Política de Privacidade
            </Link>
          </div>
      </div>
    </footer>
  );
};

export default Footer;
