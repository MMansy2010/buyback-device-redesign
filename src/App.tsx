import React from 'react';
import { MotionConfig } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { SearchModal } from './components/layout/SearchModal';
import { CartDrawer } from './components/layout/CartDrawer';
import { QuickInspectModal } from './components/layout/QuickInspectModal';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { BrandAndCategorySection } from './components/sections/BrandAndCategorySection';
import { FeaturedAndDealsSection } from './components/sections/FeaturedAndDealsSection';
import { InspectionAndProcessSection } from './components/sections/InspectionAndProcessSection';
import { AssuranceAndBenefitsSection } from './components/sections/AssuranceAndBenefitsSection';
import { BuybackAndImpactSection } from './components/sections/BuybackAndImpactSection';
import { TestimonialsAndFaqSection } from './components/sections/TestimonialsAndFaqSection';
import { ProductListingPage } from './pages/ProductListingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const ToastBanner: React.FC = () => {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#0E1111] text-[#F7F7F5] border border-[#262B2D] shadow-xl text-xs font-medium"
    >
      {toastMessage}
    </div>
  );
};

const MainContent: React.FC = () => {
  const { route } = useStore();

  if (route.page === 'shop') {
    return <ProductListingPage key={route.category || 'all'} initialCategory={route.category} />;
  }

  if (route.page === 'product') {
    return <ProductDetailPage key={route.slug} slug={route.slug} />;
  }

  return (
    <>
      <HeroSection />
      <BrandAndCategorySection />
      <FeaturedAndDealsSection />
      <InspectionAndProcessSection />
      <AssuranceAndBenefitsSection />
      <BuybackAndImpactSection />
      <TestimonialsAndFaqSection />
    </>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#111315]">
          <Navbar />
          <MobileMenu />
          <SearchModal />
          <CartDrawer />
          <QuickInspectModal />
          <ToastBanner />

          <main className="flex-1">
            <MainContent />
          </main>

          <Footer />
        </div>
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;
