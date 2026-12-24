'use client';

import type { ReactNode } from 'react';
import type { Locale } from '@/lib/enquiry';

interface BidiTextProps {
  locale: Locale;
  value: string;
}

/**
 * Isolates Latin-script runs inside Arabic copy without changing the copy itself.
 * This keeps product names, technology identifiers, URLs, and currency fragments
 * readable while leaving Arabic conjunctions and prefixes in the RTL text flow.
 */
const LATIN_RUN = /[A-Za-z0-9$€£+][A-Za-z0-9$€£+.,:/#?&=_%-]*(?:[ \u00A0]+[A-Za-z0-9$€£+][A-Za-z0-9$€£+.,:/#?&=_%-]*)*/g;

export function BidiText({ locale, value }: BidiTextProps) {
  if (locale !== 'ar') return <>{value}</>;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let partIndex = 0;

  for (const match of value.matchAll(LATIN_RUN)) {
    const start = match.index ?? 0;
    if (start > lastIndex) nodes.push(value.slice(lastIndex, start));
    nodes.push(
      <bdi key={partIndex++} dir="ltr">
        {match[0]}
      </bdi>
    );
    lastIndex = start + match[0].length;
  }

  if (lastIndex < value.length) nodes.push(value.slice(lastIndex));
  return <>{nodes}</>;
}
