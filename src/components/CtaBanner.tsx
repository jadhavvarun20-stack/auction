export default function CtaBanner() {
  return (
    <section className="relative py-20 overflow-hidden text-center">
      {/* Gold gradient bg */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #7a4d00 0%, #c8920a 35%, #e8b83a 55%, #c8920a 75%, #7a4d00 100%)' }}
      />
      {/* Center glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 65% 80% at 50% 50%, rgba(255,220,80,0.35) 0%, transparent 65%)' }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <h2
          data-aos="zoom-in"
          className="font-display text-3xl md:text-[2.75rem] font-extrabold text-white mb-3 leading-tight"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.25)' }}
        >
          Start <span style={{ color: '#fff8e0' }}>Bidding Today</span> &amp; Save Big!
        </h2>
        <p data-aos="fade-up" data-aos-delay="100" className="text-sm mb-8 text-white/80">
          Join thousands of satisfied buyers. Your dream vehicle is one bid away.
        </p>
        <div data-aos="fade-up" data-aos-delay="200">
          <a
            href="#auctions"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-sm
              bg-white text-gray-900 border border-white/30
              shadow-[0_4px_20px_rgba(0,0,0,0.2)]
              hover:shadow-[0_6px_28px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 transition-all duration-200"
          >
            Browse Auctions
          </a>
        </div>
      </div>
    </section>
  );
}
