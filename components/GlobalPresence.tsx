'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function GlobalPresence() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    
    // Animate connection lines
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.connection-path',
        { strokeDasharray: 1000, strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 4,
          ease: 'power2.inOut',
          stagger: 0.5,
          repeat: -1,
          yoyo: true,
        }
      );
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative z-10 py-[24px] md:py-[48px] lg:py-[80px] border-b border-white/5 bg-[#0A0A0A] h-auto min-h-auto">
      <div className="w-full max-w-[1400px] mx-auto px-[20px] md:px-[16px] flex flex-col lg:flex-row lg:items-center gap-[24px] lg:gap-[32px]">
        
        {/* Text Block */}
        <div className="w-full lg:w-1/2 max-w-[100%] lg:max-w-[650px] mx-auto text-center lg:text-left flex flex-col justify-center">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[clamp(28px,8vw,40px)] lg:text-[clamp(48px,6vw,90px)] leading-[1.1] font-sans font-medium uppercase mb-[16px]"
          >
            Global Reach.<br />
            <span className="font-serif italic text-[#C8A87D] font-normal lowercase">local insight.</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[14px] lg:text-[18px] leading-[1.6] text-[#F4EFE8]/70 font-light tracking-wide max-w-[650px] mx-auto lg:mx-0"
          >
            Delivering immersive experiences across Asia Pacific, Europe, and South Asia. Our network ensures exceptional production value worldwide.
          </motion.p>
        </div>

        {/* Map Graphic */}
        <div className="w-full lg:w-1/2 relative flex items-center justify-center">
          <div className="w-full aspect-[16/9] max-h-[220px] md:max-h-[350px] lg:max-h-[500px] relative">
            {/* Abstract SVG Map representation */}
            <svg ref={svgRef} viewBox="0 0 800 400" className="w-full h-full opacity-80 object-contain" style={{ filter: 'drop-shadow(0 0 10px rgba(200, 168, 125, 0.2))' }}>
              {/* Dots for continents */}
              <g fill="rgba(255,255,255,0.05)">
                <circle cx="150" cy="150" r="3" />
                <circle cx="200" cy="120" r="3" />
                <circle cx="250" cy="200" r="3" />
                <circle cx="650" cy="180" r="3" />
                <circle cx="700" cy="250" r="3" />
              </g>
              
              {/* Highlighted Nodes */}
              <g fill="#C8A87D">
                {/* UK */}
                <circle cx="380" cy="100" r="6" className="animate-pulse" />
                <text x="380" y="80" fill="#F4EFE8" fontSize="14" textAnchor="middle" className="font-light tracking-wider">UK</text>
                
                {/* India */}
                <circle cx="550" cy="180" r="6" className="animate-pulse" />
                <text x="550" y="200" fill="#F4EFE8" fontSize="14" textAnchor="middle" className="font-light tracking-wider">INDIA</text>
                
                {/* Singapore */}
                <circle cx="620" cy="230" r="6" className="animate-pulse" />
                <text x="640" y="245" fill="#F4EFE8" fontSize="14" textAnchor="middle" className="font-light tracking-wider">SINGAPORE</text>
              </g>

              {/* Connecting Lines */}
              <path 
                d="M 380 100 Q 460 120 550 180" 
                fill="none" 
                stroke="rgba(200, 168, 125, 0.4)" 
                strokeWidth="2" 
                className="connection-path" 
              />
              <path 
                d="M 550 180 Q 580 200 620 230" 
                fill="none" 
                stroke="rgba(200, 168, 125, 0.4)" 
                strokeWidth="2" 
                className="connection-path" 
              />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
