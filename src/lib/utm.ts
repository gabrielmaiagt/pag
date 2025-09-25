'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export function readUTM(): { [key: string]: string } {
  const searchParams = useSearchParams();
  const [utmParams, setUtmParams] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const params: { [key: string]: string } = {};
    searchParams.forEach((value, key) => {
      if (key.startsWith('utm_')) {
        params[key] = value;
      }
    });
    setUtmParams(params);
  }, [searchParams]);

  return utmParams;
}

export function preserveUTMs(href: string, utmParams: { [key: string]: string }): string {
    if (Object.keys(utmParams).length === 0) {
        return href;
    }
    const url = new URL(href, window.location.origin);
    for (const key in utmParams) {
        url.searchParams.set(key, utmParams[key]);
    }
    return url.pathname + url.search;
}
