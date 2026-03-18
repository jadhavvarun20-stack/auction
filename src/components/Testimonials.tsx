'use client';
import { useEffect, useRef } from 'react';
import { testimonials } from '@/data/testimonials';
import { FaStar, FaStarHalfStroke } from 'react-icons/fa6';

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-gold-400 text-sm mb-4">
      {[1, 2, 3, 4, 5].map(i => (
        rating >= i ? <FaStar key={i} /> : rating >= i - 0.5 ? <FaStarHalfStroke key={i} /> : null
      ))}
    </div>
  );
}

export default function Testimonials() {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let sw: unknown;
    async function init() {
      const { Swiper } = await import('swiper');
      const { Pagination, Autoplay } = await import('swiper/modules');

      if (!swiperRef.current) return;
      sw = new Swiper(swiperRef.current, {
        modules: [Pagination, Autoplay],
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: { delay: 4500, disableOnInteraction: false },
        pagination: { el: '.testi-pagination', clickable: true },
        breakpoints: { 700: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
      });
    }
    init();
    return () => {
      if (sw && typeof (sw as { destroy?: () => void }).destroy === 'function') {
        (sw as { destroy: () => void }).destroy();
      }
    };
  }, []);

  return (
    <section className="py-24 section-warm">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block bg-[rgba(212,160,23,0.1)] border border-[rgba(212,160,23,0.3)] text-gold-500 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-4">
            Real Experiences
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
            What Our <span className="text-gold-500">Users Say</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our community has to say.
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="relative pb-12">
          <div ref={swiperRef} className="swiper overflow-hidden">
            <div className="swiper-wrapper">
              {testimonials.map(t => (
                <div key={t.id} className="swiper-slide">
                  <div className="h-full bg-white border border-gray-200 rounded-2xl p-8 hover:border-[rgba(212,160,23,0.4)] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(212,160,23,0.12)] transition-all duration-300">
                    <Stars rating={t.stars} />
                    <p className="text-sm text-gray-600 leading-relaxed mb-5 italic">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-500 to-gold-400 text-white flex items-center justify-center font-extrabold text-lg flex-shrink-0">
                        {t.name[0]}
                      </div>
                      <div>
                        <strong className="block text-sm font-bold text-gray-900">{t.name}</strong>
                        <span className="text-xs text-gray-400">{t.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="testi-pagination swiper-pagination mt-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
