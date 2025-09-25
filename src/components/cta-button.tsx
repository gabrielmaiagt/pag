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
      className={className}
    >
      <Link href={finalHref}>{children}</Link>
    </Button>
  );
}
