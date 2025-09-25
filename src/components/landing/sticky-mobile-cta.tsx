'use client';

import { useEffect, useState } from 'react';
import { CTAButton } from '@/components/cta-button';

export default function StickyMobileCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 inset-x-0 p-3 bg-gray-900/50 backdrop-blur border-t border-white/10 md:hidden z-50">
        <CTAButton href="/backredirect" className="w-full">
            QUERO CONSTRUIR MINHA PÁGINA
        </CTAButton>
    </div>
  );
}
