import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ABOUT_CONTENT, COMPANY, SERVICE_OFFERINGS } from '@/lib/data';

export const metadata: Metadata = {
  title: `About | ${COMPANY.name}`,
  description: `Learn about ${COMPANY.name} — ${COMPANY.tagline} in Houston, TX.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <Image
          src="/hero.jpg"
          alt="{COMPANY.name}"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="text-[#6E9478] text-[10px] tracking-[0.4em] uppercase mb-4">
            Our Story
          </p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl">About</h1>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 md:gap-16 items-start">
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image
              src="/owner_scott.jpg"
              alt="Scott McCool, founder of In Bloom Inc., with a bouquet of red roses"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <div className="flex flex-col gap-8">
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight text-foreground">
              Houston florals with{' '}
              <em className="italic text-[#6E9478]">heart & artistry.</em>
            </h2>
            <p className="text-foreground/65 text-lg leading-relaxed">
              {ABOUT_CONTENT.intro}
            </p>
            <p className="text-foreground/65 text-lg leading-relaxed">
              {ABOUT_CONTENT.body}
            </p>
            <p className="text-foreground/65 text-lg leading-relaxed">
              {ABOUT_CONTENT.evolution}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/contact"
                className="inline-flex justify-center px-8 py-3.5 bg-[#6E9478] text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#85A98E] transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/gallery"
                className="inline-flex justify-center px-8 py-3.5 border border-border text-foreground text-xs tracking-[0.2em] uppercase hover:border-[#6E9478] hover:text-[#6E9478] transition-all"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-8 bg-[#0e0c08]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#6E9478] text-[10px] tracking-[0.35em] uppercase mb-4">
              What We Offer
            </p>
            <h2 className="font-serif text-white text-3xl sm:text-4xl">
              Services
            </h2>
          </div>
          <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SERVICE_OFFERINGS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border border-white/10 px-4 py-3 text-sm text-white/70"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#6E9478] flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
