import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/CartProvider';

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair'
});

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-jakarta'
});

export const metadata: Metadata = {
  title: 'Coffee Shack by Wood Reinvented | Stirchley, Birmingham',
  description: 'Family run coffee and gift shop in Stirchley, Birmingham. We turn old wood into beautiful creations for your home.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${playfair.variable} ${jakarta.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased text-[#1a1a1a]">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
