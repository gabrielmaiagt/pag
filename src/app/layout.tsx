import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster";
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { CTAButton } from '@/components/cta-button';

export const metadata: Metadata = {
  title: 'Construa sua página de vendas',
  description: 'Construa página de vendas e funis completos em menos de 1 dia.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet" />
        <style>{`
          :root { 
            --bg:#0B0F14; 
            --text:#E6E9EF; 
            --muted:#9AA4B2; 
            --border:rgba(255,255,255,.08); 
            --card:rgba(255,255,255,.05); 
            --accent:#22D3EE;
          }
          html, body {
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }
        `}</style>
      </head>
      <body className="bg-[var(--bg)] text-[var(--text)] antialiased">
        <FirebaseClientProvider>
          {children}
        </FirebaseClientProvider>
        <Toaster />
        <div className="md:hidden fixed bottom-3 inset-x-3 z-50">
          <a href="#comprar"
             className="block w-full text-center h-12 leading-[48px] rounded-2xl font-semibold
                        shadow-[0_10px_30px_-10px_rgba(34,211,238,.6)]
                        bg-[var(--accent)] text-[#042026]">
            QUERO CONSTRUIR MINHA PÁGINA
          </a>
        </div>
      </body>
    </html>
  );
}