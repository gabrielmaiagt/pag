'use client';

import Link from 'next/link';
import { readUTM, preserveUTMs } from '@/lib/utm';
import { Button } from './ui/button';

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function CTAButton({ href, children, className }: CTAButtonProps) {
  const utmParams = readUTM();
  const finalHref = preserveUTMs(href, utmParams);

  return (
    <Button
      asChild
      className={`inline-flex h-14 items-center justify-center rounded-2xl bg-cyan-400 px-8 py-4 text-lg font-semibold text-gray-900 shadow transition hover:scale-[1.02] hover:bg-cyan-400/90 ${className}`}
    >
      <Link href={finalHref}>{children}</Link>
    </Button>
  );
}
