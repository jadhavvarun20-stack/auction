import { FaUserCheck, FaCar, FaGavel, FaTrophy } from 'react-icons/fa6';

const steps = [
  { icon: <FaUserCheck size={32} />, title: 'Sign Up',         desc: 'Create Your Account' },
  { icon: <FaCar size={32} />,       title: 'Browse Vehicles', desc: 'Find Your Ideal Car' },
  { icon: <FaGavel size={32} />,     title: 'Place Your Bid',  desc: 'Make Your Offer' },
  { icon: <FaTrophy size={32} />,    title: 'Win the Auction', desc: 'Bid & Win' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 relative section-warm overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(212,160,23,0.12) 0%, transparent 65%)', filter: 'blur(60px)' }} />

      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="h-px flex-1 max-w-[160px]" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.6))' }} />
        <span className="text-gold-500 text-lg">✦</span>
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">How It Works</h2>
        <span className="text-gold-500 text-lg">✦</span>
        <div className="h-px flex-1 max-w-[160px]" style={{ background: 'linear-gradient(to left, transparent, rgba(212,160,23,0.6))' }} />
      </div>
      <p className="text-center text-gray-500 text-sm mb-14">Easy Steps to Get Started</p>

      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start justify-center gap-3">
          {steps.map((step, i) => (
            <div key={i} className="flex sm:flex-col items-center flex-1">
              {/* Card */}
              <div
                data-aos="fade-up"
                data-aos-delay={`${i * 100}`}
                className="group relative w-full flex flex-col items-center text-center
                  px-5 py-9 rounded-2xl cursor-default
                  bg-white border border-gray-200
                  shadow-[0_2px_16px_rgba(0,0,0,0.06)]
                  hover:border-[rgba(212,160,23,0.5)]
                  hover:-translate-y-1.5
                  hover:shadow-[0_12px_40px_rgba(212,160,23,0.15)]
                  transition-all duration-300 overflow-hidden"
              >
                {/* Top accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  style={{ background: 'linear-gradient(90deg, transparent, #d4a017, transparent)' }} />

                {/* Step number */}
                <div className="absolute top-3 left-4 text-[10px] font-bold text-gold-400 tracking-widest">
                  {String(i + 1).padStart(2, '0')}
                </div>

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
                      {step.icon}
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ boxShadow: '0 0 24px rgba(212,160,23,0.3)' }} />
                </div>

                <h4 className="font-bold text-sm text-gray-900 mb-1.5">{step.title}</h4>
                <p className="text-[11px] text-gray-500">{step.desc}</p>
              </div>

              {/* Arrow */}
              {i < steps.length - 1 && (
                <div className="hidden sm:flex items-center justify-center w-8 mt-9 flex-shrink-0 text-gold-400 text-2xl font-bold">›</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
