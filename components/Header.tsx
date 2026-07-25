import React from 'react';
import { Coffee, MapPin, Instagram, Menu as MenuIcon } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="fixed top-0 w-full bg-[#faf8f5]/90 backdrop-blur-md z-30 border-b border-[#dcd5c6]">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#234b41] rounded-full flex items-center justify-center text-white">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold italic text-[#234b41] leading-tight">Coffee Shack</h1>
            <p className="text-[10px] text-[#8c5e3c] tracking-widest uppercase">by Wood Reinvented</p>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-[#234b41] font-medium">
          <Link href="#coffee" className="hover:text-[#1a1a1a] transition-colors">Our Coffee</Link>
          <Link href="#wood" className="hover:text-[#1a1a1a] transition-colors">Wood Gifts</Link>
          <Link href="#visit" className="hover:text-[#1a1a1a] transition-colors">Visit Us</Link>
          <a 
            href="https://instagram.com/coffeeshack_by_woodreinvented" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#234b41] hover:text-[#16332b] transition-colors"
          >
            <Instagram className="w-5 h-5" />
            <span className="text-sm">@coffeeshack_by_woodreinvented</span>
          </a>
        </nav>
        
        <button className="md:hidden p-2 text-[#234b41]">
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
