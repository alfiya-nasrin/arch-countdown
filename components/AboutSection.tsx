'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="relative z-10 py-20 md:py-40 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="max-w-4xl mx-auto text-justify md:text-left flex flex-col gap-16">
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-xl md:text-2xl font-light leading-[1.4] tracking-wide text-[#F4EFE8]"
        >
          ARCHPRODUCTIONS is an international experiential design and creative production studio specializing in <span className="font-serif text-[#C8A87D]">luxury brand experiences</span>, event environments, exhibitions, retail activations, and immersive spatial design.
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-sm md:text-base font-light leading-relaxed tracking-wide text-[#F4EFE8]/80"
        >
          With a presence across Singapore, the United Kingdom, and India, we partner with brands, agencies, and organizations to create meaningful experiences that inspire audiences and elevate brand engagement.
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-sm md:text-base font-light leading-relaxed tracking-wide text-[#F4EFE8]/80"
        >
          Our multidisciplinary approach combines strategic thinking, creative storytelling, and technical expertise to deliver projects with exceptional attention to detail and craftsmanship. From luxury retail environments to large-scale exhibitions, we transform ambitious ideas into impactful realities.
        </motion.p>

      </div>
    </section>
  );
}
