'use client';

import { motion } from 'framer-motion';

const EXPERTISE = [
  "Experiential & Event Design",
  "Luxury Brand Activations",
  "Retail & Pop-Up Experiences",
  "Exhibition & Trade Show Design",
  "Spatial & Environmental Design",
  "3D Visualization & CGI",
  "Technical Design Development",
  "Production Documentation & Support"
];

export default function ExpertiseSection() {
  return (
    <section className="relative z-10 pt-8 pb-16 md:pt-12 md:pb-32 px-6 md:px-12 border-y border-white/5 bg-[#0A0A0A]/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <motion.h3 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.3em] text-[#C8A87D] uppercase font-medium mb-16"
        >
          Core Expertise
        </motion.h3>

        <div className="grid grid-cols-2 gap-3 md:gap-x-12 md:gap-y-6">
          {EXPERTISE.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-lg p-4 md:p-8 luxury-hover group cursor-pointer flex items-center text-center md:text-left justify-center md:justify-start"
            >
              <h4 className="text-xs md:text-lg font-light tracking-wide text-[#F4EFE8] group-hover:text-[#C8A87D] transition-colors duration-500">
                {item}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
