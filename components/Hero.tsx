import React from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-[#1a1a1a]">
      <div className="absolute inset-0 z-0 opacity-40">
        <Image 
          src="/images/hero.jpg" 
          alt="Coffee Shack Interior" 
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#8c5e3c]/40 border border-[#8c5e3c]/50 text-[#faf8f5] text-[10px] uppercase tracking-widest mb-6 backdrop-blur-sm">
          Stirchley, Birmingham
        </span>
        <h2 className="text-5xl md:text-7xl font-serif font-bold italic text-[#faf8f5] mb-6 leading-tight drop-shadow-xl">
          Crafted with care, <br className="hidden md:block"/>brewed with love.
        </h2>
        <p className="text-lg md:text-xl text-[#f0ece1] mb-10 max-w-xl mx-auto leading-relaxed drop-shadow-md">
          Sip, shop, and stay a while. We are a family-run coffee and gift shop turning old wood into beautiful creations for your home.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link 
            href="#coffee"
            className="px-8 py-4 bg-[#234b41] hover:bg-[#16332b] text-[#faf8f5] rounded-full font-bold transition-all shadow-lg hover:shadow-black/20"
          >
            Explore Menu
          </Link>
          <Link 
            href="#wood"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-[#faf8f5] rounded-full font-bold transition-all"
          >
            Shop Wood Gifts
          </Link>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <Link href="#coffee" className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white/80 hover:text-white transition-colors block">
          <ArrowDown className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
