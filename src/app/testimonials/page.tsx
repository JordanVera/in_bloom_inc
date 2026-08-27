import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import TestimonialsSection from '@/components/testimonials/TestimonialsSection';
import { COMPANY, GOOGLE_RATING } from '@/lib/data';

export const metadata: Metadata = {
  title: `Testimonials | ${COMPANY.name}`,
  description: `Read ${GOOGLE_RATING.reviewCount} Google reviews (${GOOGLE_RATING.rating} stars) for ${COMPANY.name} in Houston, TX.`,
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <Image
          src="/hero.jpg"
          alt="In Bloom Inc. testimonials"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="text-[#6E9478] text-[10px] tracking-[0.4em] uppercase mb-4">
            Client Love
          </p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl">
            Testimonials
          </h1>
          <p className="mt-4 text-white/70 text-sm">
            {GOOGLE_RATING.rating} ★ on Google · {GOOGLE_RATING.reviewCount} reviews
          </p>
        </div>
      </section>

      <TestimonialsSection />

      <section className="py-16 px-6 lg:px-8 bg-background border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-foreground/60 leading-relaxed mb-8">
            Had a great experience with us? We would love to hear from you on Google.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={COMPANY.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#6E9478] text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#85A98E] transition-colors duration-200"
            >
              Read & Review on Google
              <ExternalLink size={14} />
            </a>
            <Link
              href="/contact"
              className="inline-flex justify-center px-8 py-3.5 border border-border text-foreground text-xs tracking-[0.2em] uppercase hover:border-[#6E9478] hover:text-[#6E9478] transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
