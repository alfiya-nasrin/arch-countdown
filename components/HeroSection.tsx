'use client';

import { motion } from 'framer-motion';
import CountdownSection from './CountdownSection';

export default function HeroSection() {
  return (
    <section className="relative z-10 flex flex-col items-center pt-32 pb-8 md:pt-40 md:pb-12 px-6 text-center">
      <motion.img 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        src="/assets/logo.png" 
        alt="ARCHPRODUCTIONS" 
        className="absolute top-6 left-6 md:top-12 md:left-12 h-16 md:h-24 object-contain"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />
      
      <div className="flex flex-col items-center gap-2 mb-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1] font-sans font-medium uppercase"
        >
          Designing
        </motion.h1>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-serif italic text-[#C8A87D] my-1"
        >
          Extraordinary
        </motion.h1>
        
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1] font-sans font-medium uppercase"
        >
          Experiences
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.8 }}
        className="text-[10px] md:text-xs text-[#F4EFE8]/70 max-w-2xl font-light leading-relaxed tracking-wider mb-8"
      >
        ARCHPRODUCTIONS is an international experiential design and creative production studio crafting luxury brand experiences, immersive environments, exhibitions, retail activations, and spatial storytelling across global markets.
      </motion.p>

      <CountdownSection />
    </section>
  );
}
