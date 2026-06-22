'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BRANDS = ["LUXURY", "FASHION", "BEAUTY", "LIFESTYLE", "AUTOMOTIVE"];

export default function BrandMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.marquee-inner', {
        xPercent: -50,
        ease: 'none',
        duration: 20,
        repeat: -1,
      });
    }, marqueeRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative z-10 py-10 md:py-16 overflow-hidden bg-[#0A0A0A] border-y border-white/5" ref={marqueeRef}>
      <div className="marquee-inner flex whitespace-nowrap" style={{ width: '200%' }}>
        {/* Render twice for seamless loop */}
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex w-1/2 justify-around items-center">
            {BRANDS.map((brand, idx) => (
              <span key={`${i}-${idx}`} className="text-4xl md:text-5xl font-sans uppercase font-medium text-transparent" style={{ WebkitTextStroke: '1px rgba(244, 239, 232, 0.2)' }}>
                {brand}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
