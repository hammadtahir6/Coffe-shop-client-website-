'use client';

import React from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { useCart } from './CartProvider';

const WOOD_PRODUCTS = [
  { 
    id: 'w1', 
    name: 'Handcrafted Wood Gifts', 
    price: 35.00, 
    description: 'Browse our collection of hand-finished wooden gifts, boards, and holders.',
    image: '/images/wood-gifts.jpg'
  },
  { 
    id: 'w2', 
    name: 'Bespoke Tea & Coffee Boards', 
    price: 18.00, 
    description: 'Perfectly sized serving boards for your daily brew, made from reclaimed timber.',
    image: '/images/tea-set.jpg'
  },
  { 
    id: 'w3', 
    name: 'Custom Coffee Bar Fitouts', 
    price: 150.00, 
    description: 'We build beautiful, hard-wearing countertops and barista stations.',
    image: '/images/espresso-machine.jpg'
  },
  { 
    id: 'w4', 
    name: 'Custom Furniture', 
    price: 85.00, 
    description: 'Sturdy, rustic seating and tables designed for comfort and durability.',
    image: '/images/interior-seating.jpg'
  }
];

export function WoodSection() {
  const { addItem } = useCart();

  return (
    <section id="wood" className="py-24 bg-[#f0ece1]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold italic text-[#1a1a1a] mb-4">Wood Reinvented</h2>
          <p className="text-[#4a4a4a] text-lg">
            From our workshop to your table. We turn old, discarded wood into beautiful, practical creations for your home.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WOOD_PRODUCTS.map((product) => (
            <div key={product.id} className="group relative bg-[#faf8f5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#f0ede8] hover:border-[#234b41]">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={product.image}
                  alt={product.description}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-[#1a1a1a] text-lg">{product.name}</h3>
                </div>
                <p className="text-[#8c5e3c] text-[11px] mb-6 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-serif italic font-bold text-[#1a1a1a] text-lg">£{product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => addItem({ ...product, type: 'wood' })}
                    className="flex items-center gap-2 px-4 py-2 bg-[#234b41] text-[#faf8f5] rounded-lg hover:bg-[#16332b] transition-colors text-sm font-bold"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-[#1a1a1a] text-[#faf8f5] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="md:w-2/3">
            <h3 className="text-3xl font-serif font-bold italic mb-4">Looking for something custom?</h3>
            <p className="text-[#8c5e3c] text-lg leading-relaxed">
              We take commissions for custom furniture and gifts. If you have a specific space to fill or an idea in mind, let&apos;s talk about bringing it to life.
            </p>
          </div>
          <div>
            <a href="#visit" className="inline-block px-8 py-4 bg-[#234b41] text-[#faf8f5] rounded-full font-bold hover:bg-[#16332b] transition-colors">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
