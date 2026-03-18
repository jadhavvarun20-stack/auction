'use client';
import { useEffect } from 'react';

export default function AosInit() {
  useEffect(() => {
    import('aos').then(({ default: AOS }) => {
      AOS.init({ duration: 700, easing: 'ease-out-quart', once: true, offset: 60 });
    });
  }, []);
  return null;
}
