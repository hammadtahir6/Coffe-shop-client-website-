'use client';

import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from './CartProvider';
import { motion } from 'motion/react';

export function CartFloatingButton() {
  const { items, setIsOpen } = useCart();
  
  if (items.length === 0) return null;
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="fixed bottom-6 right-6 bg-[#234b41] text-[#faf8f5] p-4 rounded-full shadow-xl hover:bg-[#16332b] transition-all z-40 flex items-center gap-2"
      onClick={() => setIsOpen(true)}
    >
      <ShoppingBag className="w-6 h-6" />
      <span className="absolute -top-2 -right-2 bg-[#8c5e3c] text-[#faf8f5] text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#234b41]">
        {totalItems}
      </span>
    </motion.button>
  );
}
