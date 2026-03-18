'use client';
import { useState, useCallback } from 'react';
import AosInit from '@/components/AosInit';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import Auctions from '@/components/Auctions';
import FeaturedVehicles from '@/components/FeaturedVehicles';
import CtaBanner from '@/components/CtaBanner';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import ScrollTop from '@/components/ScrollTop';

export default function Home() {
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' | 'default' }>({ msg: '', type: 'default' });

  const showToast = useCallback((msg: string, type: 'success' | 'error' | 'default' = 'default') => {
    setToast({ msg, type });
  }, []);

  const hideToast = useCallback(() => setToast({ msg: '', type: 'default' }), []);

  return (
    <>
      <AosInit />
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Auctions />
        <FeaturedVehicles />
        <CtaBanner />
        <Testimonials />
        <Contact onToast={showToast} />
      </main>
      <Footer />
      <Toast message={toast.msg} type={toast.type} onHide={hideToast} />
      <ScrollTop />
    </>
  );
}
