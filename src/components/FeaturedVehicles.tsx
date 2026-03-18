'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { vehicles } from '@/data/vehicles';

export default function FeaturedVehicles() {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let sw: unknown;
    async function init() {
      const { Swiper } = await import('swiper');
      const { Navigation, Pagination, Autoplay } = await import('swiper/modules');

      if (!swiperRef.current) return;
      sw = new Swiper(swiperRef.current, {
        modules: [Navigation, Pagination, Autoplay],
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: { delay: 3500, disableOnInteraction: false },
        pagination: { el: '.featured-pagination', clickable: true },
        navigation: { nextEl: '.featured-next', prevEl: '.featured-prev' },
        breakpoints: {
          600: { slidesPerView: 2 },
          900: { slidesPerView: 3 },
          1100: { slidesPerView: 4 },
        },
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
    <section className="py-24 section-light">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block bg-[rgba(212,160,23,0.1)] border border-[rgba(212,160,23,0.3)] text-gold-500 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-4">
            Handpicked
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
            Featured <span className="text-gold-500">Vehicles</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Top picks curated by our experts — premium vehicles at competitive starting prices.
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="relative pb-12">
          <div ref={swiperRef} className="swiper overflow-hidden">
            <div className="swiper-wrapper">
              {vehicles.map(v => (
                <div key={v.id} className="swiper-slide">
                  <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(212,160,23,0.18)] hover:border-[rgba(212,160,23,0.4)] transition-all duration-300">
                    <div className="relative h-[180px] overflow-hidden bg-gray-100">
                      <Image
                        src={v.image}
                        alt={v.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                      <span className="absolute top-2.5 right-2.5 bg-gradient-to-br from-gold-500 to-gold-400 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {v.tag}
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-sm mb-1 text-gray-900">{v.name}</h4>
                      <p className="text-xs text-gray-400 mb-3">{v.year}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-gold-500 font-extrabold text-base">{v.price}</span>
                        <button className="px-3 py-1.5 bg-gradient-to-br from-gold-500 to-gold-400 text-white text-xs font-bold rounded-lg hover:-translate-y-0.5 transition-transform">
                          Bid Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="featured-pagination swiper-pagination mt-4" />
            <div className="featured-prev swiper-button-prev" />
            <div className="featured-next swiper-button-next" />
          </div>
        </div>
      </div>
    </section>
  );
}
