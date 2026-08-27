import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import GalleryGrid from '@/components/gallery/GalleryGrid';
import { COMPANY, GALLERY_IMAGES } from '@/lib/data';

export const metadata: Metadata = {
  title: `Gallery | ${COMPANY.name}`,
  description: `Browse floral design work by ${COMPANY.name} in Houston, TX.`,
};

export default function GalleryPage() {
  return (
    <>
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <Image src="/gallery/gallery-01.jpg" alt="{COMPANY.name} gallery" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="text-[#6E9478] text-[10px] tracking-[0.4em] uppercase mb-4">Our Work</p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl">Gallery</h1>
          <p className="mt-3 text-white/70 text-sm">{GALLERY_IMAGES.length} photos</p>
        </div>
      </section>
      <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto">
        <GalleryGrid />
        <div className="mt-16 text-center">
          <Link href="/contact" className="inline-flex px-8 py-3.5 bg-[#6E9478] text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#85A98E] transition-colors">Start Your Inquiry</Link>
        </div>
      </section>
    </>
  );
}
