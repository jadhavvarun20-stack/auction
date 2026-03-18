'use client';
import { useState } from 'react';
import { auctions } from '@/data/auctions';
import AuctionCard from './AuctionCard';
import { FaTableCells } from 'react-icons/fa6';

const filters = [
  { label: 'All Vehicles', value: 'all' },
  { label: 'Sedans',       value: 'sedan' },
  { label: 'SUVs',         value: 'suv' },
  { label: 'Commercial',   value: 'commercial' },
  { label: 'Luxury',       value: 'luxury' },
];

export default function Auctions() {
  const [active, setActive] = useState('all');
  const visible = auctions.filter(a => active === 'all' || a.category === active);

  return (
    <section id="auctions" className="py-24 relative section-cream overflow-hidden">
      {/* Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(212,160,23,0.1) 0%, transparent 60%)', filter: 'blur(70px)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14" data-aos="fade-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-[160px]" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.6))' }} />
            <span className="text-gold-500 text-lg">✦</span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">Upcoming Auctions</h2>
            <span className="text-gold-500 text-lg">✦</span>
            <div className="h-px flex-1 max-w-[160px]" style={{ background: 'linear-gradient(to left, transparent, rgba(212,160,23,0.6))' }} />
          </div>
          <p className="text-center text-gray-500 text-sm">Don&apos;t Miss These Deals</p>
        </div>

        {/* Filters */}
        <div className="flex gap-2.5 justify-center flex-wrap mb-10" data-aos="fade-up" data-aos-delay="100">
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                active === f.value
                  ? 'bg-gradient-to-br from-gold-500 to-gold-400 text-white border-transparent shadow-[0_2px_12px_rgba(212,160,23,0.35)]'
                  : 'text-gray-600 bg-white border-gray-200 hover:border-gold-400 hover:text-gray-900 shadow-sm'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((a, i) => (
            <div key={a.id} data-aos="fade-up" data-aos-delay={`${(i % 3) * 100 + 100}`}>
              <AuctionCard a={a} />
            </div>
          ))}
        </div>

        <div className="text-center mt-10" data-aos="fade-up">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-gray-300 text-gray-700 font-semibold bg-white shadow-sm hover:border-gold-400 hover:text-gold-500 transition-all duration-200">
            <FaTableCells /> View All Auctions
          </button>
        </div>
      </div>
    </section>
  );
}
