import { FaShieldHalved, FaGavel, FaLock, FaCarSide } from 'react-icons/fa6';

const features = [
  { icon: <FaShieldHalved size={36} />, title: 'Verified Bank Vehicles',  desc: 'All listings KYC-verified from banks & NBFCs' },
  { icon: <FaGavel size={36} />,        title: 'Transparent Bidding',     desc: 'Real-time bids with zero hidden fees' },
  { icon: <FaLock size={36} />,         title: 'Secure Transactions',     desc: '256-bit SSL on all payments' },
  { icon: <FaCarSide size={36} />,      title: 'Wide Vehicle Selection',  desc: '50+ categories from hatchbacks to luxury' },
];

export default function Features() {
  return (
    <section id="features" className="py-20 relative section-light overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute -top-20 left-1/4 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.1) 0%, transparent 60%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.07) 0%, transparent 60%)', filter: 'blur(50px)' }} />

      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="h-px flex-1 max-w-[160px]" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.6))' }} />
        <span className="text-gold-500 text-lg">✦</span>
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">Key Features</h2>
        <span className="text-gold-500 text-lg">✦</span>
        <div className="h-px flex-1 max-w-[160px]" style={{ background: 'linear-gradient(to left, transparent, rgba(212,160,23,0.6))' }} />
      </div>
      <p className="text-center text-gray-500 text-sm mb-14">Why Choose Us</p>

      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={`${i * 80}`}
              className="group relative flex flex-col items-center text-center
                px-5 py-9 rounded-2xl cursor-default
                bg-white border border-gray-200
                shadow-[0_2px_16px_rgba(0,0,0,0.05)]
                hover:border-[rgba(212,160,23,0.5)]
                hover:-translate-y-1.5
                hover:shadow-[0_12px_40px_rgba(212,160,23,0.15)]
                transition-all duration-300 overflow-hidden"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                style={{ background: 'linear-gradient(90deg, transparent, #d4a017, transparent)' }} />

              {/* Gold emblem */}
              <div className="relative mb-5">
                <div className="w-20 h-20 rounded-full flex items-center justify-center
                    border-2 border-[rgba(212,160,23,0.3)] group-hover:border-gold-500
                    transition-all duration-300"
                  style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.12) 0%, rgba(212,160,23,0.04) 60%, transparent 100%)' }}
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-gold-500
                      border border-[rgba(212,160,23,0.25)] transition-all duration-300
                      group-hover:bg-gradient-to-br group-hover:from-gold-500 group-hover:to-gold-400
                      group-hover:text-white group-hover:border-transparent"
                    style={{ background: 'rgba(212,160,23,0.08)' }}
                  >
                    {f.icon}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: '0 0 24px rgba(212,160,23,0.3)' }} />
              </div>

              <h4 className="font-bold text-sm text-gray-900 mb-1.5 leading-snug">{f.title}</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
