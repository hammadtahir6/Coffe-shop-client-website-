import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { MenuSection } from '@/components/MenuSection';
import { WoodSection } from '@/components/WoodSection';
import { VisitSection } from '@/components/VisitSection';
import { Footer } from '@/components/Footer';
import { CartFloatingButton } from '@/components/CartFloatingButton';
import { CartDrawer } from '@/components/CartDrawer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf8f5] font-sans selection:bg-[#234b41]/20 selection:text-[#234b41]">
      <Header />
      <Hero />
      <MenuSection />
      <WoodSection />
      <VisitSection />
      <Footer />
      <CartFloatingButton />
      <CartDrawer />
    </main>
  );
}
