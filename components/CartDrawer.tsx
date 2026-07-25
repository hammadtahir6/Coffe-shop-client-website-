'use client';

import React, { useState } from 'react';
import { useCart } from './CartProvider';
import { X, Minus, Plus, ShoppingBag, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function CartDrawer() {
  const { items, removeItem, updateQuantity, total, isOpen, setIsOpen, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    method: 'whatsapp',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/send-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          total,
          customerDetails: formData,
          method: formData.method
        })
      });
      
      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          clearCart();
          setIsOpen(false);
          setSuccess(false);
          setFormData({ name: '', contact: '', method: 'whatsapp', notes: '' });
        }, 3000);
      } else {
        alert('Failed to send order. Please try again.');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen && items.length === 0) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#faf8f5] shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-[#dcd5c6] flex justify-between items-center bg-white">
              <h2 className="text-2xl font-serif italic text-[#1a1a1a] flex items-center gap-2">
                <ShoppingBag className="w-6 h-6" /> Your Order
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-[#f0ece1] rounded-full transition-colors text-[#8c5e3c]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-[#8c5e3c] space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p>Your cart is empty.</p>
                </div>
              ) : success ? (
                <div className="flex flex-col items-center justify-center h-full text-green-700 space-y-4 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif italic">Order Received!</h3>
                  <p className="text-[#4a4a4a]">We&apos;ve got your order. We&apos;ll be in touch shortly.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4">
                    {items.map(item => (
                      <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-xl border border-[#dcd5c6] shadow-sm">
                        <div className="flex-1">
                          <h4 className="font-medium text-[#1a1a1a]">{item.name}</h4>
                          <p className="text-[#1a1a1a] font-medium">£{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-3 bg-[#faf8f5] rounded-lg p-1 border border-[#dcd5c6]">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:bg-[#faf8f5] rounded-md text-[#4a4a4a] transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-4 text-center text-[#1a1a1a] font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:bg-[#faf8f5] rounded-md text-[#4a4a4a] transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-[#dcd5c6]">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <h3 className="font-serif text-lg text-[#1a1a1a] mb-4">Contact Details</h3>
                      
                      <div>
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-1">Name</label>
                        <input 
                          required
                          type="text" 
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          className="w-full px-4 py-2 rounded-lg border border-[#dcd5c6] focus:ring-2 focus:ring-[#234b41] focus:border-[#234b41] outline-none transition-all bg-white"
                          placeholder="Your full name"
                        />
                      </div>
                      
                      <div className="flex gap-4">
                        <label className="flex-1 flex items-center gap-2 p-3 border border-[#dcd5c6] rounded-lg cursor-pointer hover:bg-[#faf8f5] transition-colors has-[:checked]:border-[#234b41] has-[:checked]:bg-[#234b41]/10">
                          <input 
                            type="radio" 
                            name="contactMethod" 
                            value="whatsapp"
                            checked={formData.method === 'whatsapp'}
                            onChange={e => setFormData({...formData, method: e.target.value})}
                            className="text-[#234b41] focus:ring-[#234b41]"
                          />
                          <span className="text-sm font-medium text-[#1a1a1a]">WhatsApp</span>
                        </label>
                        <label className="flex-1 flex items-center gap-2 p-3 border border-[#dcd5c6] rounded-lg cursor-pointer hover:bg-[#faf8f5] transition-colors has-[:checked]:border-[#234b41] has-[:checked]:bg-[#234b41]/10">
                          <input 
                            type="radio" 
                            name="contactMethod" 
                            value="email"
                            checked={formData.method === 'email'}
                            onChange={e => setFormData({...formData, method: e.target.value})}
                            className="text-[#234b41] focus:ring-[#234b41]"
                          />
                          <span className="text-sm font-medium text-[#1a1a1a]">Email</span>
                        </label>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-1">
                          {formData.method === 'whatsapp' ? 'WhatsApp Number' : 'Email Address'}
                        </label>
                        <input 
                          required
                          type={formData.method === 'email' ? 'email' : 'tel'} 
                          value={formData.contact}
                          onChange={e => setFormData({...formData, contact: e.target.value})}
                          className="w-full px-4 py-2 rounded-lg border border-[#dcd5c6] focus:ring-2 focus:ring-[#234b41] focus:border-[#234b41] outline-none transition-all bg-white"
                          placeholder={formData.method === 'whatsapp' ? '+44 7000 000000' : 'you@example.com'}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-1">Order Notes (Optional)</label>
                        <textarea 
                          value={formData.notes}
                          onChange={e => setFormData({...formData, notes: e.target.value})}
                          className="w-full px-4 py-2 rounded-lg border border-[#dcd5c6] focus:ring-2 focus:ring-[#234b41] focus:border-[#234b41] outline-none transition-all bg-white resize-none"
                          placeholder="Any special requests or delivery details?"
                          rows={3}
                        />
                      </div>

                      <div className="pt-4 mt-6 border-t border-[#dcd5c6]">
                        <div className="flex justify-between items-end mb-6">
                          <span className="text-[#4a4a4a] font-medium">Total to pay</span>
                          <span className="text-2xl font-serif italic text-[#1a1a1a]">£{total.toFixed(2)}</span>
                        </div>
                        <button 
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-[#234b41] hover:bg-[#16332b] text-[#faf8f5] py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-70"
                        >
                          {isSubmitting ? (
                            <><Loader2 className="w-5 h-5 animate-spin" /> Sending Order...</>
                          ) : (
                            <>Send Order Details</>
                          )}
                        </button>
                        <p className="text-xs text-center text-[#8c5e3c] mt-4">
                          We will contact you to arrange payment and collection/delivery.
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
