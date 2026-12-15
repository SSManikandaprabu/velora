import React, { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StoreProvider, useStore } from './context/StoreContext';
import { Preloader } from './components/Preloader';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { OriginStory } from './components/OriginStory';
import { CollectionGallery } from './components/CollectionGallery';
import { CraftsmanshipStory } from './components/CraftsmanshipStory';
import { ExperienceGallery } from './components/ExperienceGallery';
import { Gifting } from './components/Gifting';
import { Boutique } from './components/Boutique';
import { Journal } from './components/Journal';
import { FinalCinematic } from './components/FinalCinematic';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { SearchOverlay } from './components/SearchOverlay';
import { AccountModal } from './components/AccountModal';
import { CheckoutModal } from './components/CheckoutModal';
import { EditorialModals } from './components/EditorialModals';

gsap.registerPlugin(ScrollTrigger);

const VeloraExperience: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const {
    toastMessage,
    setIsCartOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    setIsCheckoutOpen,
    setActiveProduct,
    setActiveArticle,
    setActiveExperience,
    openShopWithCategory,
  } = useStore();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Scroll progress indicator
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      }
    };
    window.addEventListener('scroll', updateProgress, { passive: true });

    // Escape key closes active overlays
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setIsAccountOpen(false);
        setIsCheckoutOpen(false);
        setActiveProduct(null);
        setActiveArticle(null);
        setActiveExperience(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('keydown', onKeyDown);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [
    setActiveArticle,
    setActiveExperience,
    setActiveProduct,
    setIsAccountOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    setIsSearchOpen,
  ]);

  const handleNavigate = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-fill" />
      </div>

      <Preloader onComplete={() => setPreloaderDone(true)} />
      <Navigation onNavigate={handleNavigate} />

      <main>
        <Hero ready={preloaderDone} onNavigate={handleNavigate} />
        <OriginStory />
        <CollectionGallery />
        <CraftsmanshipStory />
        <ExperienceGallery />
        <Gifting />
        <Boutique />
        <Journal />
        <FinalCinematic onDiscover={() => openShopWithCategory('All')} />
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Interactive E-Commerce & Editorial Overlays */}
      <CartDrawer />
      <ProductModal />
      <SearchOverlay />
      <AccountModal />
      <CheckoutModal />
      <EditorialModals />

      {toastMessage && (
        <div className="velora-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <VeloraExperience />
    </StoreProvider>
  );
}
