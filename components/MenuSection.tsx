'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from './CartProvider';
import Image from 'next/image';

const COFFEE_MENU = [
  { id: 'c1', name: 'Espresso', price: 2.20, description: 'Rich, intense, and perfectly extracted.' },
  { id: 'c2', name: 'Americano', price: 2.80, description: 'Double shot of espresso over hot water.' },
  { id: 'c3', name: 'Latte', price: 3.20, description: 'Smooth steamed milk with a shot of espresso.' },
  { id: 'c4', name: 'Cappuccino', price: 3.20, description: 'Equal parts espresso, steamed milk, and milk foam.' },
  { id: 'c5', name: 'Flat White', price: 3.00, description: 'Double ristretto with silky microfoam.' },
  { id: 'c6', name: 'Mocha', price: 3.50, description: 'Espresso combined with rich hot chocolate.' },
];

const TREATS = [
  { id: 't1', name: 'Homemade Brownie', price: 3.00, description: 'Gooey, rich chocolate brownie.' },
  { id: 't2', name: 'Vegan Flapjack', price: 2.50, description: 'Oats, golden syrup, and seeds.' },
  { id: 't3', name: 'Pastry of the Day', price: 2.80, description: 'Freshly baked every morning.' },
];

export function MenuSection() {
  const { addItem } = useCart();

  return (
    <section id="coffee" className="py-24 bg-[#faf8f5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold italic text-[#1a1a1a] mb-4">Our Coffee Menu</h2>
          <p className="text-[#4a4a4a] text-lg">
            Ethically sourced beans, expertly roasted and prepared with passion. Add items to your order, and we&apos;ll have them ready for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-serif italic text-[#1a1a1a] mb-8 pb-2 border-b border-[#dcd5c6]">Hot Drinks</h3>
            <div className="space-y-6">
              {COFFEE_MENU.map((item) => (
                <div key={item.id} className="group flex justify-between items-start">
                  <div className="flex-1 pr-6">
                    <h4 className="font-bold text-[#1a1a1a] text-lg">{item.name}</h4>
                    <p className="text-[#8c5e3c] text-sm mt-1">{item.description}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-serif italic font-bold text-[#1a1a1a] text-lg">£{item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => addItem({ ...item, type: 'coffee' })}
                      className="p-2 rounded-full bg-[#f0ece1] text-[#234b41] hover:bg-[#234b41] hover:text-[#faf8f5] transition-colors"
                      aria-label={`Add ${item.name} to order`}
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-serif italic text-[#1a1a1a] mb-8 pb-2 border-b border-[#dcd5c6]">Treats</h3>
            <div className="space-y-6">
              {TREATS.map((item) => (
                <div key={item.id} className="group flex justify-between items-start">
                  <div className="flex-1 pr-6">
                    <h4 className="font-bold text-[#1a1a1a] text-lg">{item.name}</h4>
                    <p className="text-[#8c5e3c] text-sm mt-1">{item.description}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-serif italic font-bold text-[#1a1a1a] text-lg">£{item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => addItem({ ...item, type: 'coffee' })}
                      className="p-2 rounded-full bg-[#f0ece1] text-[#234b41] hover:bg-[#234b41] hover:text-[#faf8f5] transition-colors"
                      aria-label={`Add ${item.name} to order`}
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10 relative h-48 rounded-2xl overflow-hidden shadow-md">
              <Image 
                src="/images/brownies.jpg" 
                alt="Coffee and pastries" 
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
