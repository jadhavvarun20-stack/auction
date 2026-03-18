'use client';
import Image from 'next/image';
import { FaCircle, FaCalendar, FaShieldHalved, FaCrown } from 'react-icons/fa6';
import { useCountdown } from '@/hooks/useCountdown';
import type { Auction } from '@/data/auctions';

export default function AuctionCard({ a }: { a: Auction }) {
  const { display, urgent } = useCountdown(a.endTime);

  return (
    <div className="group relative rounded-2xl overflow-hidden cursor-default
      bg-white border border-gray-200
      shadow-[0_2px_16px_rgba(0,0,0,0.07)]
      hover:border-[rgba(212,160,23,0.5)]
      hover:-translate-y-1.5
      hover:shadow-[0_12px_40px_rgba(212,160,23,0.18)]
      transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-[180px] overflow-hidden bg-gray-100">
        <Image
          src={a.image} alt={a.alt} fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Live / Scheduled */}
        {a.status === 'live' ? (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500 text-white px-2.5 py-1 rounded-full text-[10px] font-bold">
            <FaCircle className="text-[6px] animate-pulse" /> LIVE
          </div>
        ) : (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-blue-600 text-white px-2.5 py-1 rounded-full text-[10px] font-bold">
            <FaCalendar className="text-[8px]" /> Scheduled
          </div>
        )}

        {/* Countdown */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono border ${
          urgent ? 'bg-red-50 border-red-300 text-red-600' : 'bg-white/90 border-gray-200 text-gray-700'
        }`}>
          {display}
        </div>

        {/* Badge */}
        <div className={`absolute bottom-3 right-3 flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full border ${
          a.badgeVariant === 'premium'
            ? 'bg-purple-50 border-purple-300 text-purple-700'
            : 'bg-amber-50 border-amber-300 text-amber-700'
        }`}>
          {a.badgeVariant === 'premium' ? <FaCrown className="text-[8px]" /> : <FaShieldHalved className="text-[8px]" />}
          {a.badge}
        </div>
      </div>

      {/* Body */}
      <div className="px-5 pt-4 pb-5">
        <p className="text-[10px] text-gold-500 uppercase tracking-widest mb-0.5 font-semibold">{a.categoryLabel}</p>
        <h4 className="font-bold text-base text-gray-900 mb-1 truncate">{a.title}</h4>
        <p className="text-[11px] text-gray-500 mb-4">{a.subtitle}</p>

        <div className="h-px mb-4 bg-gray-100" />

        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">Starting Bid</p>
            <p className="text-lg font-extrabold text-gold-500">{a.startingBid}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">Current</p>
            <p className="text-sm font-bold text-gray-800">{a.currentBid}</p>
          </div>
        </div>

        <button className="w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200
          bg-gray-50 border border-gray-200 text-gray-700
          hover:bg-gradient-to-br hover:from-gold-500 hover:to-gold-400
          hover:text-white hover:border-transparent
          hover:shadow-[0_4px_20px_rgba(212,160,23,0.35)]"
        >
          View Details
        </button>
      </div>

      {/* Bottom gold accent on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
        style={{ background: 'linear-gradient(90deg, transparent, #d4a017, transparent)' }} />
    </div>
  );
}
