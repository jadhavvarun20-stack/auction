'use client';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'default';
  onHide: () => void;
}

export default function Toast({ message, type, onHide }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(onHide, 3500);
    return () => clearTimeout(id);
  }, [message, onHide]);

  if (!message) return null;

  const bg =
    type === 'success'
      ? 'bg-emerald-500/10 border-emerald-500/40'
      : type === 'error'
      ? 'bg-red-500/10 border-red-500/40'
      : 'bg-navy-600 border-white/8';

  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[3000] px-7 py-3.5 rounded-xl border text-sm font-medium text-white shadow-[0_8px_32px_rgba(0,0,0,0.35)] whitespace-nowrap animate-[fade-in-up_0.4s_ease] ${bg}`}>
      {message}
    </div>
  );
}
