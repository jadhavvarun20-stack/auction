'use client';
import { FaPhone, FaEnvelope, FaLocationDot, FaClock, FaPaperPlane } from 'react-icons/fa6';

interface ContactProps {
  onToast: (msg: string, type?: 'success' | 'error') => void;
}

const info = [
  { icon: <FaPhone />,       label: 'Phone Support', value: '+91 1800-AUTOBID (Free)' },
  { icon: <FaEnvelope />,    label: 'Email Us',       value: 'support@autobid.in' },
  { icon: <FaLocationDot />, label: 'Head Office',    value: 'AutoBid Tower, BKC, Mumbai – 400051' },
  { icon: <FaClock />,       label: 'Working Hours',  value: 'Mon–Sat, 9:00 AM – 8:00 PM' },
];

export default function Contact({ onToast }: ContactProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onToast('✓ Message sent! We\'ll get back to you shortly.', 'success');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 section-warm">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block bg-gold-500/10 border border-gold-500/30 text-gold-600 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-4">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
            Contact <span className="text-gold-500">Us</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Have questions? Our team is here to help you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 items-start">
          {/* Info */}
          <div className="flex flex-col gap-6" data-aos="fade-right" data-aos-delay="100">
            {info.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold-500/10 border border-gold-500/20 rounded-xl flex items-center justify-center text-gold-500 text-lg flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <strong className="block text-sm font-bold mb-0.5 text-gray-900">{item.label}</strong>
                  <span className="text-sm text-gray-500">{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form
            data-aos="fade-left"
            data-aos-delay="100"
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-3xl p-9 shadow-[0_4px_32px_rgba(0,0,0,0.07)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-gray-600">Full Name</span>
                <input type="text" placeholder="Your name" required
                  className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-gray-600">Email Address</span>
                <input type="email" placeholder="your@email.com" required
                  className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 mb-4">
              <span className="text-xs font-semibold text-gray-600">Subject</span>
              <select className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none focus:border-gold-500 transition-all appearance-none">
                <option value="">Select a topic</option>
                <option>Buying a Vehicle</option>
                <option>Selling / Listing</option>
                <option>Payment Issues</option>
                <option>Account Support</option>
                <option>Other</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 mb-5">
              <span className="text-xs font-semibold text-gray-600">Message</span>
              <textarea rows={4} placeholder="How can we help you?" required
                className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all resize-y"
              />
            </label>
            <button type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                bg-gradient-to-br from-gold-500 to-gold-400 text-white font-bold
                hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(212,160,23,0.4)] transition-all"
            >
              <FaPaperPlane /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
