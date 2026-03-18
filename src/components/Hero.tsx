'use client';
import Image from 'next/image';
import { FaMagnifyingGlass, FaShieldHalved, FaCircle, FaArrowRight } from 'react-icons/fa6';
import { GiGavel } from 'react-icons/gi';

const stats = [
  { value: '12,000+', label: 'Vehicles Sold' },
  { value: '₹480Cr+', label: 'Auction Value' },
  { value: '98%',     label: 'Satisfaction' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fffdf8 0%, #fdf6e8 40%, #f7eed8 100%)' }}
    >

      {/* ── ANIMATED BACKGROUND ── */}

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(212,160,23,0.15) 1.5px, transparent 1.5px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Orb 1 — large warm gold, top-right */}
      <div className="animate-orb-1 absolute pointer-events-none rounded-full"
        style={{
          width: '600px', height: '600px',
          top: '-180px', right: '-120px',
          background: 'radial-gradient(circle, rgba(232,184,58,0.22) 0%, rgba(212,160,23,0.08) 50%, transparent 72%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Orb 2 — medium, bottom-left */}
      <div className="animate-orb-2 absolute pointer-events-none rounded-full"
        style={{
          width: '450px', height: '450px',
          bottom: '-100px', left: '-80px',
          background: 'radial-gradient(circle, rgba(212,160,23,0.18) 0%, rgba(232,184,58,0.06) 55%, transparent 72%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Orb 3 — small, top-left */}
      <div className="animate-orb-3 absolute pointer-events-none rounded-full"
        style={{
          width: '280px', height: '280px',
          top: '120px', left: '5%',
          background: 'radial-gradient(circle, rgba(245,204,106,0.2) 0%, transparent 65%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Spinning dashed ring 1 — top right */}
      <div className="animate-spin-slow absolute pointer-events-none"
        style={{ top: '40px', right: '6%', width: '340px', height: '340px' }}
      >
        <svg viewBox="0 0 340 340" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <circle cx="170" cy="170" r="164" stroke="rgba(212,160,23,0.13)" strokeWidth="1.5" strokeDasharray="14 9"/>
          <circle cx="170" cy="170" r="138" stroke="rgba(212,160,23,0.07)" strokeWidth="1" strokeDasharray="6 16"/>
        </svg>
      </div>

      {/* Spinning dashed ring 2 — bottom right, reverse */}
      <div className="animate-spin-reverse absolute pointer-events-none"
        style={{ bottom: '30px', right: '3%', width: '240px', height: '240px' }}
      >
        <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <circle cx="120" cy="120" r="114" stroke="rgba(212,160,23,0.1)" strokeWidth="1.5" strokeDasharray="8 12"/>
          <circle cx="120" cy="120" r="90" stroke="rgba(232,184,58,0.06)" strokeWidth="1" strokeDasharray="4 18"/>
        </svg>
      </div>

      {/* Spinning dashed ring 3 — left center */}
      <div className="animate-spin-slow absolute pointer-events-none"
        style={{ top: '30%', left: '-70px', width: '280px', height: '280px', animationDuration: '30s' }}
      >
        <svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <circle cx="140" cy="140" r="134" stroke="rgba(212,160,23,0.09)" strokeWidth="1" strokeDasharray="10 14"/>
        </svg>
      </div>

      {/* Floating particles */}
      {[
        { x: '18%', delay: '0s',    size: 5,  dur: '4s'   },
        { x: '33%', delay: '1.2s',  size: 3,  dur: '5.5s' },
        { x: '52%', delay: '0.6s',  size: 4,  dur: '3.8s' },
        { x: '68%', delay: '2s',    size: 3,  dur: '6s'   },
        { x: '80%', delay: '0.3s',  size: 6,  dur: '4.5s' },
        { x: '10%', delay: '1.8s',  size: 3,  dur: '5s'   },
        { x: '90%', delay: '0.9s',  size: 4,  dur: '4.2s' },
        { x: '44%', delay: '3.1s',  size: 3,  dur: '5.8s' },
      ].map((p, i) => (
        <div key={i} className="absolute pointer-events-none rounded-full bg-gold-400"
          style={{
            left: p.x, bottom: '20%',
            width: p.size, height: p.size,
            opacity: 0.6,
            animation: `particle-rise ${p.dur} ease-out ${p.delay} infinite`,
          }}
        />
      ))}

      {/* Diamond accents */}
      <div className="absolute pointer-events-none"
        style={{ top: '22%', right: '20%', width: '14px', height: '14px',
          background: 'rgba(212,160,23,0.4)', transform: 'rotate(45deg)',
          animation: 'pulse-dot 3s ease-in-out infinite' }}
      />
      <div className="absolute pointer-events-none"
        style={{ top: '65%', right: '14%', width: '9px', height: '9px',
          background: 'rgba(212,160,23,0.25)', transform: 'rotate(45deg)',
          animation: 'pulse-dot 4s ease-in-out 1s infinite' }}
      />
      <div className="absolute pointer-events-none"
        style={{ top: '35%', left: '14%', width: '11px', height: '11px',
          background: 'rgba(212,160,23,0.3)', transform: 'rotate(45deg)',
          animation: 'pulse-dot 3.5s ease-in-out 0.5s infinite' }}
      />
      <div className="absolute pointer-events-none"
        style={{ top: '55%', left: '6%', width: '7px', height: '7px',
          background: 'rgba(212,160,23,0.2)', transform: 'rotate(45deg)',
          animation: 'pulse-dot 5s ease-in-out 2s infinite' }}
      />

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-5xl mx-auto px-6 md:px-12 pt-28 pb-6 text-center">

          {/* Live badge */}
          <div className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full border border-[rgba(212,160,23,0.4)] bg-[rgba(212,160,23,0.08)]" data-aos="fade-down">
            <span className="w-6 h-6 bg-gradient-to-br from-gold-500 to-gold-400 rounded-md flex items-center justify-center text-white text-[11px]">
              <GiGavel />
            </span>
            <FaCircle className="text-[6px] text-red-400 animate-pulse-dot" />
            <span className="text-[11px] font-bold text-gold-500 tracking-[0.16em] uppercase">Live Auctions Open</span>
          </div>

          {/* Heading */}
          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="font-display font-extrabold leading-[1.06] tracking-tight mb-6 text-gray-900"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 4.8rem)' }}
          >
            Drive Your{' '}
            <span className="relative inline-block text-gold-500" style={{ textShadow: '0 2px 30px rgba(212,160,23,0.3)' }}>
              Dream
              <span className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full"
                style={{ background: 'linear-gradient(90deg, transparent, #d4a017, transparent)' }} />
            </span>
            <br />
            <span className="text-gray-800">Through </span>
            <span className="text-gold-500" style={{ textShadow: '0 2px 30px rgba(212,160,23,0.3)' }}>
              Smart Auctions
            </span>
          </h1>

          {/* Subtext */}
          <p data-aos="fade-up" data-aos-delay="160"
            className="text-gray-500 text-base md:text-lg mb-10 leading-relaxed max-w-[500px] mx-auto"
          >
            Buy premium vehicles from banks &amp; dealers at unbeatable prices.
            Transparent bidding. Zero hidden fees.
          </p>

          {/* CTA Buttons */}
          <div data-aos="fade-up" data-aos-delay="240" className="flex gap-4 flex-wrap justify-center mb-14">
            <a
              href="#auctions"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-2xl font-bold text-sm
                bg-gradient-to-br from-gold-500 to-gold-400 text-white
                shadow-[0_8px_30px_rgba(212,160,23,0.5)]
                hover:shadow-[0_12px_40px_rgba(212,160,23,0.65)] hover:-translate-y-1 transition-all duration-200"
            >
              <FaMagnifyingGlass className="text-xs" /> Explore Auctions
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-2xl font-bold text-sm
                bg-white text-gray-800 border border-gray-200
                shadow-[0_4px_16px_rgba(0,0,0,0.07)]
                hover:border-[rgba(212,160,23,0.45)] hover:text-gold-500 hover:-translate-y-1 transition-all duration-200"
            >
              How It Works <FaArrowRight className="text-xs" />
            </a>
          </div>

          {/* Stats pill */}
          <div data-aos="fade-up" data-aos-delay="300"
            className="inline-flex items-center gap-0 bg-white border border-gray-200 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] overflow-hidden"
          >
            {stats.map((s, i) => (
              <div key={i} className={`px-8 py-4 text-center ${i < stats.length - 1 ? 'border-r border-gray-100' : ''}`}>
                <p className="text-xl font-extrabold text-gray-900 leading-none">{s.value}</p>
                <p className="text-[11px] text-gray-400 mt-1 tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Car illustration — centered, floating above bottom */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pb-16" data-aos="fade-up" data-aos-delay="200">
        {/* Glow under car */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[55%] h-10 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(212,160,23,0.35) 0%, transparent 70%)', filter: 'blur(16px)' }}
        />

        <div className="animate-hero-car relative">
          <Image
            src="/images/hero-car-light.svg"
            alt="Premium vehicle at auction"
            width={900}
            height={540}
            className="w-full h-auto"
            priority
          />

          {/* Floating badge — left */}
          <div className="absolute bottom-[22%] left-[-10px] md:left-[-30px] flex items-center gap-2.5 bg-white border border-gray-200 rounded-2xl px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
            <div className="w-8 h-8 bg-green-50 border border-green-200 rounded-full flex items-center justify-center flex-shrink-0">
              <FaShieldHalved className="text-green-500 text-sm" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-900 leading-none">Bank Verified</p>
              <p className="text-[9px] text-gray-400 mt-0.5">HDFC Bank Asset</p>
            </div>
          </div>

          {/* Floating badge — right */}
          <div className="absolute bottom-[22%] right-[-10px] md:right-[-30px] flex items-center gap-2.5 bg-white border border-gray-200 rounded-2xl px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
            <div className="w-8 h-8 bg-red-50 border border-red-200 rounded-full flex items-center justify-center flex-shrink-0">
              <FaCircle className="text-red-500 text-[8px] animate-pulse" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-900 leading-none">48 Live Bids</p>
              <p className="text-[9px] text-gray-400 mt-0.5">Ends in 2h 34m</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 pb-6 flex justify-center">
        <div className="animate-bounce-down flex flex-col items-center gap-1 text-gray-400 text-[10px] uppercase tracking-widest">
          <span>Scroll</span><span>▼</span>
        </div>
      </div>
    </section>
  );
}
