'use client';

import Link from 'next/link';
import HeroSlideshow from '@/components/HeroSlideshow';
import { FEATURED_WORK, TESTIMONIALS } from '@/lib/data';
import LightboxGallery, { useLightbox } from '@/components/LightboxGallery';
import FadeIn from '@/components/FadeIn';
import TestimonialStrip from '@/components/TestimonialStrip';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { open, currentIndex, images, openLightbox, closeLightbox } = useLightbox();

  const featuredLightboxImages = FEATURED_WORK.map((img) => ({
    id: img.id,
    src: img.src,
    alt: img.alt,
    title: img.title,
  }));

  return (
    <>
      {/* Hero Slideshow */}
      <HeroSlideshow />

      {/* Featured Work */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-14">
              <p className="text-[#d4af37] text-xs uppercase tracking-[0.3em] mb-3">
                Portfolio
              </p>
              <h2
                className="text-3xl md:text-4xl text-[#f5f5f5]"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Featured Work
              </h2>
            </div>
          </FadeIn>

          <div className="masonry-grid">
            {FEATURED_WORK.map((img, index) => (
              <FadeIn key={img.id} delay={index * 100}>
                <div className="masonry-grid-item group cursor-pointer">
                  <div
                    className="img-overlay relative overflow-hidden"
                    onClick={() => openLightbox(index, featuredLightboxImages)}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                      <span className="text-[#d4af37] text-[10px] uppercase tracking-[0.2em] mb-1 block">
                        {img.category}
                      </span>
                      <span
                        className="text-white text-sm font-medium"
                        style={{ fontFamily: 'var(--font-playfair)' }}
                      >
                        {img.title}
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="text-center mt-12">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-3 text-sm uppercase tracking-[0.12em] border border-[#333] text-[#f5f5f5] hover:border-[#d4af37] hover:text-[#d4af37] transition-colors duration-300"
              >
                View Full Portfolio
                <ArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Gold divider */}
      <div className="gold-line" />

      {/* Testimonials */}
      <TestimonialStrip />

      {/* Gold divider */}
      <div className="gold-line" />

      {/* CTA Section */}
      <section className="py-24 bg-[#0a0a0a] text-center">
        <div className="max-w-2xl mx-auto px-6">
          <FadeIn>
            <p className="text-[#d4af37] text-xs uppercase tracking-[0.3em] mb-4">
              Start Your Story
            </p>
            <h2
              className="text-3xl md:text-5xl text-[#f5f5f5] mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Let&apos;s Work Together
            </h2>
            <p className="text-[#888] mb-10 leading-relaxed">
              Whether it&apos;s a portrait session, a commercial project, or your special day —
              I&apos;d love to hear your vision and bring it to life through my lens.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 text-sm uppercase tracking-[0.12em] bg-[#d4af37] text-[#0a0a0a] font-medium hover:bg-[#e8c94a] transition-colors duration-300"
            >
              Book a Session
              <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Lightbox */}
      {open && (
        <LightboxGallery
          images={images}
          open={open}
          currentIndex={currentIndex}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}
