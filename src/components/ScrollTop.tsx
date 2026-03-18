'use client';
import { useEffect, useState } from 'react';
import { FaChevronUp } from 'react-icons/fa6';

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-7 right-7 w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-400 text-navy-900 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(212,160,23,0.35)] z-[999] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(212,160,23,0.4)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5 pointer-events-none'
      }`}
    >
      <FaChevronUp />
    </button>
  );
}
