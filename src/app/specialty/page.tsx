import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { COMPANY, SPECIALTY_CONTENT, SPECIALTY_IMAGES } from '@/lib/data';

export const metadata: Metadata = {
  title: `Specialty | ${COMPANY.name}`,
  description: `Large-scale floral installations, seasonal décor, and custom event styling by ${COMPANY.name} in Houston, TX.`,
};

export default function SpecialtyPage() {
  return (
    <>
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <Image
          src={SPECIALTY_IMAGES[0].src}
          alt={SPECIALTY_IMAGES[0].alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="text-[#6E9478] text-[10px] tracking-[0.4em] uppercase mb-4">
            Installations & Décor
          </p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl">
            Specialty
          </h1>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-8 max-w-3xl mx-auto">
        <h2 className="font-serif text-4xl sm:text-5xl leading-tight text-foreground text-center mb-8">
          {SPECIALTY_CONTENT.title}
        </h2>
        <p className="text-foreground/65 text-lg leading-relaxed text-center">
          {SPECIALTY_CONTENT.intro}{' '}
          <a
            href={COMPANY.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6E9478] hover:underline underline-offset-4"
          >
            follow us on social media
          </a>
          {SPECIALTY_CONTENT.outro}
        </p>
      </section>

      <section className="pb-20 px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SPECIALTY_IMAGES.map((img) => (
            <div key={img.id} className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-flex px-8 py-3.5 bg-[#6E9478] text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#85A98E] transition-colors"
          >
            Start Your Inquiry
          </Link>
        </div>
      </section>
    </>
  );
}
