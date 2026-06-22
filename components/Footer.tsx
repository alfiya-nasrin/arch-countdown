'use client';

import { FaLinkedin, FaInstagram, FaBehance } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#0A0A0A] pt-16 md:pt-32 pb-8 md:pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="text-4xl md:text-6xl font-sans uppercase font-medium leading-[1.1] tracking-tighter text-[#F4EFE8]">
            Creating Spaces.<br/>
            Crafting Stories.<br/>
            <span className="font-serif italic text-[#C8A87D] font-normal lowercase">delivering impact.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-12">
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-xs tracking-[0.2em] text-[#C8A87D] uppercase mb-6">Inquiries</h4>
            <a href="mailto:hello@archproductions.com" className="text-lg md:text-xl font-light hover:text-[#C8A87D] transition-colors">
              hello@archproductions.com
            </a>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-[#C8A87D] uppercase mb-6">Locations</h4>
            <ul className="space-y-4 text-sm font-light text-[#F4EFE8]/70">
              <li>Singapore — <span className="opacity-50">APAC HQ</span></li>
              <li>United Kingdom — <span className="opacity-50">Europe</span></li>
              <li>India — <span className="opacity-50">South Asia</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-[#C8A87D] uppercase mb-6">Socials</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><a href="#" className="flex items-center gap-2 hover:text-[#C8A87D] transition-colors"><FaLinkedin size={16}/> LinkedIn</a></li>
              <li><a href="#" className="flex items-center gap-2 hover:text-[#C8A87D] transition-colors"><FaInstagram size={16}/> Instagram</a></li>
              <li><a href="#" className="flex items-center gap-2 hover:text-[#C8A87D] transition-colors"><FaBehance size={16}/> Behance</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-24 text-[10px] text-center md:text-left tracking-widest text-[#F4EFE8]/30 uppercase">
          &copy; {new Date().getFullYear()} ARCHPRODUCTIONS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
