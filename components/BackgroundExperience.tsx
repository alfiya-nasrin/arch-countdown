'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function BackgroundExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      // Gentle subtle movements
      gsap.to('.geo-shape', {
        y: 'random(-50, 50)',
        x: 'random(-50, 50)',
        rotation: 'random(-15, 15)',
        duration: 20,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: {
          amount: 10,
          from: 'random'
        }
      });
      
      gsap.to('.spotlight', {
        x: 'random(-200, 200)',
        y: 'random(-100, 100)',
        duration: 15,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0A0A0A]">
      <div className="bg-noise mix-blend-overlay opacity-30" />
      
      {/* Layer 1: Architectural Wireframes */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(244, 239, 232, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(244, 239, 232, 0.5) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

      {/* Layer 2: Geometric Forms */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-[#C8A87D]/10 rounded-full geo-shape" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] border border-[#C8A87D]/5 rounded-full geo-shape" />

      {/* Layer 3: Spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[50vh] bg-[#C8A87D]/5 blur-[120px] rounded-full mix-blend-screen spotlight" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-[#F4EFE8]/5 blur-[150px] rounded-full mix-blend-screen spotlight" />
    </div>
  );
}
