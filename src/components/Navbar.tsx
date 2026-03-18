'use client';
import { useState } from 'react';
import { useScrollNavbar } from '@/hooks/useScrollNavbar';
import { GiGavel } from 'react-icons/gi';

const links = [
  { href: '#home',        label: 'Home' },
  { href: '#how-it-works',label: 'How It Works' },
  { href: '#features',    label: 'Features' },
  { href: '#auctions',    label: 'Auctions' },
  { href: '#contact',     label: 'Contact' },
];

export default function Navbar() {
  const scrolled = useScrollNavbar();
  const [open, setOpen] = useState(false);

  const close  = () => { setOpen(false); document.body.style.overflow = ''; };
  const toggle = () => { const n = !open; setOpen(n); document.body.style.overflow = n ? 'hidden' : ''; };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'scrolled-nav py-3' : 'py-[18px]'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-8 md:px-12 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 text-xl font-extrabold flex-shrink-0 tracking-tight text-gray-900">
          <span className="w-9 h-9 bg-gradient-to-br from-gold-500 to-gold-400 rounded-lg flex items-center justify-center text-white text-sm shadow-md">
            <GiGavel />
          </span>
          <span>Auto<span className="text-gold-500">Bid</span></span>
        </a>

        {/* Desktop nav — centered */}
        <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium text-sm px-4 py-2 rounded-lg transition-all duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-5 py-2 rounded-lg text-sm font-bold
              bg-gradient-to-br from-gold-500 to-gold-400 text-white
              shadow-[0_2px_12px_rgba(212,160,23,0.35)]
              hover:shadow-[0_4px_20px_rgba(212,160,23,0.5)] hover:-translate-y-0.5 transition-all duration-200"
          >
            Contact Us
          </a>
          {/* Hamburger */}
          <button className="md:hidden flex flex-col gap-[5px] p-2 z-[1001]" onClick={toggle} aria-label="Toggle menu">
            <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 origin-center ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 origin-center ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div className={`md:hidden fixed inset-0 bg-white z-[1000] flex flex-col justify-center px-8 gap-2 transition-all duration-300 ${
        open ? 'opacity-100 visible translate-x-0' : 'opacity-0 invisible translate-x-full'
      }`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={close}
            className="text-gray-800 text-xl font-medium py-3 px-5 rounded-xl hover:bg-gray-100 transition-all">
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
