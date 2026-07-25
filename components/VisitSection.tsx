'use client';

import React, { useState } from 'react';
import { MapPin, Clock, Loader2, Send } from 'lucide-react';

export function VisitSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      } else {
        alert('Failed to send message.');
      }
    } catch (e) {
      alert('An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="visit" className="py-24 bg-[#f0ece1] border-t border-[#dcd5c6]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-serif italic text-[#1a1a1a] mb-6">Join our Stirchley community</h2>
          <p className="text-[#4a4a4a] text-lg mb-10 leading-relaxed">
            Pop in for a flat white, browse our latest wood creations, or just say hello. We can&apos;t wait to welcome you.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#234b41]/10 text-[#234b41] rounded-full shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#1a1a1a] text-lg mb-1">Find Us</h4>
                <p className="text-[#4a4a4a] leading-relaxed">
                  1189 Pershore Road<br />
                  Stirchley, Birmingham<br />
                  B30 2YT, United Kingdom
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#234b41]/10 text-[#234b41] rounded-full shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#1a1a1a] text-lg mb-1">Opening Hours</h4>
                <ul className="text-[#4a4a4a] space-y-1">
                  <li className="flex justify-between w-48"><span>Mon - Fri:</span> <span>7:30am - 4:00pm</span></li>
                  <li className="flex justify-between w-48"><span>Saturday:</span> <span>8:00am - 4:00pm</span></li>
                  <li className="flex justify-between w-48"><span>Sunday:</span> <span>9:00am - 3:00pm</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-[#dcd5c6]">
          <h3 className="text-2xl font-serif italic text-[#1a1a1a] mb-6">Send an Enquiry</h3>
          
          {success ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                <Send className="w-6 h-6" />
              </div>
              <p className="font-bold">Message sent successfully!</p>
              <p className="text-sm">Thanks for reaching out. We&apos;ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#1a1a1a] mb-1">Name</label>
                <input 
                  id="name"
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-[#dcd5c6] focus:ring-2 focus:ring-[#234b41] focus:border-[#234b41] outline-none transition-all"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#1a1a1a] mb-1">Email</label>
                <input 
                  id="email"
                  type="email" 
                  required
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-[#dcd5c6] focus:ring-2 focus:ring-[#234b41] focus:border-[#234b41] outline-none transition-all"
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#1a1a1a] mb-1">Message</label>
                <textarea 
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-[#dcd5c6] focus:ring-2 focus:ring-[#234b41] focus:border-[#234b41] outline-none transition-all resize-none"
                  placeholder="I&apos;m interested in a custom wooden table..."
                />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#234b41] hover:bg-[#16332b] text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin"/> Sending...</> : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
