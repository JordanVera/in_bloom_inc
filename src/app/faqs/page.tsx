import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FaqAccordion from '@/components/faq/FaqAccordion';
import { COMPANY } from '@/lib/data';

export const metadata: Metadata = {
  title: `FAQs | ${COMPANY.name}`,
  description: `Frequently asked questions about delivery, shop hours, events, and more at ${COMPANY.name} in Houston, TX.`,
};

export default function FaqsPage() {
  return (
    <>
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <Image
          src="/hero.jpg"
          alt={`${COMPANY.name} FAQs`}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="text-[#6E9478] text-[10px] tracking-[0.4em] uppercase mb-4">
            Questions & Answers
          </p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl">FAQs</h1>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-8 max-w-3xl mx-auto">
        <FaqAccordion />

        <div className="mt-16 text-center">
          <p className="text-foreground/60 mb-6">
            Still have questions? We&apos;re happy to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${COMPANY.phoneHref}`}
              className="inline-flex justify-center px-8 py-3.5 bg-[#6E9478] text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#85A98E] transition-colors"
            >
              Call {COMPANY.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex justify-center px-8 py-3.5 border border-border text-foreground text-xs tracking-[0.2em] uppercase hover:border-[#6E9478] hover:text-[#6E9478] transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
