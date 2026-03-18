import { GiGavel } from 'react-icons/gi';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaLock, FaShieldHalved, FaAward } from 'react-icons/fa6';
import { FaXTwitter } from 'react-icons/fa6';

const company  = ['About AutoBid', 'Our Team', 'Careers', 'Press & Media', 'Blog'];
const services = ['Buy a Vehicle', 'Sell / List Vehicle', 'Bank Auctions', 'Dealer Portal', 'Vehicle Inspection'];
const support  = ['Help Center', 'Privacy Policy', 'Terms of Service', 'Refund Policy', 'Contact Us'];

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 border-t border-gray-200">
      <div className="pt-16 pb-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight mb-4 text-gray-900">
              <span className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-400 rounded-lg flex items-center justify-center text-white text-base">
                <GiGavel />
              </span>
              <span>Auto<span className="text-gold-500">Bid</span></span>
            </a>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-[280px]">
              India&apos;s most trusted platform for secure, transparent vehicle auctions.
            </p>
            <div className="flex gap-2.5">
              {[
                { icon: <FaFacebookF />, label: 'Facebook' },
                { icon: <FaXTwitter />, label: 'Twitter' },
                { icon: <FaInstagram />, label: 'Instagram' },
                { icon: <FaLinkedinIn />, label: 'LinkedIn' },
                { icon: <FaYoutube />, label: 'YouTube' },
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.label}
                  className="w-9 h-9 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-sm hover:bg-gradient-to-br hover:from-gold-500 hover:to-gold-400 hover:text-white hover:border-transparent hover:-translate-y-0.5 transition-all duration-200">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gray-700 mb-5">Company</h5>
            <ul className="flex flex-col gap-2.5">
              {company.map(l => <li key={l}><a href="#" className="text-sm text-gray-500 hover:text-gold-500 hover:pl-1 transition-all duration-200">{l}</a></li>)}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gray-700 mb-5">Services</h5>
            <ul className="flex flex-col gap-2.5">
              {services.map(l => <li key={l}><a href="#" className="text-sm text-gray-500 hover:text-gold-500 hover:pl-1 transition-all duration-200">{l}</a></li>)}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gray-700 mb-5">Support</h5>
            <ul className="flex flex-col gap-2.5">
              {support.map(l => <li key={l}><a href="#" className="text-sm text-gray-500 hover:text-gold-500 hover:pl-1 transition-all duration-200">{l}</a></li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 py-5">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-gray-400">&copy; 2026 AutoBid. All rights reserved.</p>
          <div className="flex gap-4 flex-wrap">
            {[
              { icon: <FaLock />, label: 'SSL Secured' },
              { icon: <FaShieldHalved />, label: 'RBI Compliant' },
              { icon: <FaAward />, label: 'ISO 27001' },
            ].map(b => (
              <span key={b.label} className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="text-gold-500">{b.icon}</span> {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
