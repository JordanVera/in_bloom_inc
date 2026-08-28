'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { COMPANY, FAQ_ITEMS } from '@/lib/data';
import { cn } from '@/lib/utils';

const linkClassName =
  'text-[#6E9478] hover:underline underline-offset-4';

function FaqAnswer({ id, answer }: { id: string; answer: string }) {
  switch (id) {
    case 'same-day-delivery':
      return (
        <>
          Yes! We typically offer same-day delivery for orders placed before 12
          p.m. CST, but it is not a guarantee. The best way to get fresh flowers
          fast is to{' '}
          <a href={`tel:${COMPANY.phoneHref}`} className={linkClassName}>
            give us a call
          </a>
          —we&apos;ll do our best to make it happen.
        </>
      );
    case 'events-weddings':
      return (
        <>
          Yes! We love designing for weddings, parties, corporate events, and
          everything in between. Visit our{' '}
          <Link href="/gallery" className={linkClassName}>
            Events page
          </Link>{' '}
          to view our gallery and to fill out our{' '}
          <Link href="/contact" className={linkClassName}>
            inquiry form
          </Link>
          .
        </>
      );
    case 'subscriptions':
      return (
        <>
          We do! Weekly, bi-weekly, and monthly flower subscriptions are
          available for homes or businesses. Click the{' '}
          <Link href="/contact" className={linkClassName}>
            subscriptions tab
          </Link>{' '}
          for information.
        </>
      );
    default:
      return answer;
  }
}

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="divide-y divide-border border-y border-border">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-start justify-between gap-4 py-6 text-left transition-colors hover:text-[#6E9478]"
            >
              <span className="font-serif text-lg sm:text-xl text-foreground">
                {item.question}
              </span>
              <ChevronDown
                size={20}
                className={cn(
                  'mt-1 shrink-0 text-[#6E9478] transition-transform duration-200',
                  isOpen && 'rotate-180',
                )}
              />
            </button>
            <div
              className={cn(
                'grid transition-all duration-200 ease-out',
                isOpen ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p className="text-foreground/65 leading-relaxed pr-8">
                  <FaqAnswer id={item.id} answer={item.answer} />
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
