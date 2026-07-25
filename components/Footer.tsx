import React from 'react';
import { Instagram } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-[#faf8f5]/80 py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-serif italic text-[#faf8f5] mb-4">Coffee Shack</h3>
          <p className="mb-4">by Wood Reinvented</p>
          <p className="text-sm">Family run coffee & gift shop turning old wood into beautiful creations.</p>
        </div>
        <div>
          <h4 className="text-[#faf8f5] font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#coffee" className="hover:text-[#234b41] transition-colors">Our Coffee</Link></li>
            <li><Link href="#wood" className="hover:text-[#234b41] transition-colors">Wood Gifts</Link></li>
            <li><Link href="#visit" className="hover:text-[#234b41] transition-colors">Visit Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[#faf8f5] font-bold mb-4">Follow Us</h4>
          <a 
            href="https://instagram.com/coffeeshack_by_woodreinvented" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#234b41] transition-colors"
          >
            <Instagram className="w-5 h-5" />
            <span>@coffeeshack_by_woodreinvented</span>
          </a>
          <p className="text-sm mt-4">
            Join our 1,100+ followers on Instagram for the latest updates, fresh bakes, and new wood creations!
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-[#faf8f5]/10 text-sm text-center">
        <p>&copy; {new Date().getFullYear()} Coffee Shack by Wood Reinvented. All rights reserved.</p>
      </div>
    </footer>
  );
}
