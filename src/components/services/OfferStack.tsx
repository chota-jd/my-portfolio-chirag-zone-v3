'use client';

import type { CSSProperties, MouseEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { services } from '@/data/services';
import { prefillContact } from '@/lib/homeNavigation';

/** Gold-leaf sheets. They are position: sticky, so each one slides over the last. */
export default function OfferStack() {
  const router = useRouter();
  const pathname = usePathname();

  const ask = (event: MouseEvent<HTMLAnchorElement>, subject: string, topic: string) => {
    prefillContact({
      subject: `Enquiry: ${subject}`,
      message: `Hi Chirag, I'd like to talk about ${topic}.\n\n`,
    });
    // Only the homepage has the contact form; elsewhere, go there first.
    if (pathname !== '/') {
      event.preventDefault();
      router.push('/');
    }
  };

  return (
    <ul className="offer-stack">
      {services.map(({ title, topic, desc, includes, figure, cta }, i) => (
        <li key={title} className="offer-sheet" style={{ '--i': i } as CSSProperties}>
          <h3 className="offer-name">
            {figure && <span className="offer-figure">{figure}</span>}
            {title}
          </h3>
          <div className="offer-body">
            <p className="offer-desc">{desc}</p>
            <ul className="offer-includes">
              {includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              href={pathname === '/' ? '#contact' : '/#contact'}
              className="offer-ask"
              onClick={(event) => ask(event, figure ? '24/7 support' : title, topic)}
            >
              {cta ?? 'Ask about this'}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
