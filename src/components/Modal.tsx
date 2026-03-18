'use client';
import { useState, useEffect } from 'react';
import { GiGavel } from 'react-icons/gi';
import { FaXmark, FaEye, FaEyeSlash } from 'react-icons/fa6';

interface ModalProps {
  type: 'login' | 'register' | null;
  onClose: () => void;
  onSwitch: (t: 'login' | 'register') => void;
  onToast: (msg: string, type?: 'success' | 'error') => void;
}

function InputField({ label, type, placeholder, required }: { label: string; type: string; placeholder: string; required?: boolean }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (show ? 'text' : 'password') : type;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-gray-600">{label}</span>
      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          required={required}
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gold-500 focus:bg-[rgba(212,160,23,0.03)] focus:ring-2 focus:ring-[rgba(212,160,23,0.2)] transition-all pr-10"
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold-500 transition-colors">
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>
    </label>
  );
}

export default function Modal({ type, onClose, onSwitch, onToast }: ModalProps) {
  const isOpen = type !== null;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      onToast(
        type === 'login' ? '✓ Welcome back! Login successful.' : '✓ Account created! Welcome to AutoBid.',
        'success'
      );
    }, 200);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div
      className={`fixed inset-0 z-[2000] flex items-center justify-center p-5 transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      style={{ background: 'rgba(100,90,70,0.45)', backdropFilter: 'blur(8px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className={`relative w-full max-w-md bg-white border border-gray-200 rounded-3xl p-10 max-h-[90vh] overflow-y-auto transition-all duration-300 ${isOpen ? 'translate-y-0 scale-100' : 'translate-y-5 scale-[0.98]'}`}
        style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-400 transition-all">
          <FaXmark />
        </button>

        <div className="text-center mb-7">
          <div className="w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-400 rounded-xl flex items-center justify-center text-white text-2xl mx-auto mb-4">
            <GiGavel />
          </div>
          <h3 className="text-2xl font-bold mb-1 text-gray-900">{type === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
          <p className="text-sm text-gray-500">{type === 'login' ? 'Sign in to your AutoBid account' : 'Join AutoBid and start bidding today'}</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {type === 'register' && (
            <div className="grid grid-cols-2 gap-3">
              <InputField label="First Name" type="text" placeholder="First name" required />
              <InputField label="Last Name" type="text" placeholder="Last name" required />
            </div>
          )}
          <InputField label={type === 'login' ? 'Email / Mobile' : 'Email Address'} type="text" placeholder={type === 'login' ? 'Enter email or mobile' : 'your@email.com'} required />
          {type === 'register' && (
            <InputField label="Mobile Number" type="tel" placeholder="+91 XXXXX XXXXX" required />
          )}
          <InputField label="Password" type="password" placeholder={type === 'login' ? 'Enter password' : 'Create password'} required />

          {type === 'login' && (
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-gray-500 cursor-pointer">
                <input type="checkbox" className="accent-gold-500 w-3.5 h-3.5" /> Remember me
              </label>
              <a href="#" className="text-gold-500 hover:text-gold-400 transition-colors">Forgot Password?</a>
            </div>
          )}

          {type === 'register' && (
            <label className="flex items-start gap-2 text-xs text-gray-500 cursor-pointer">
              <input type="checkbox" required className="accent-gold-500 w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
              I agree to the <a href="#" className="text-gold-500 mx-0.5">Terms of Service</a> and <a href="#" className="text-gold-500 ml-0.5">Privacy Policy</a>
            </label>
          )}

          <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-br from-gold-500 to-gold-400 text-white font-bold hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(212,160,23,0.35)] transition-all mt-1">
            {type === 'login' ? 'Sign In' : 'Create Account'}
          </button>

          <p className="text-center text-xs text-gray-500">
            {type === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => onSwitch(type === 'login' ? 'register' : 'login')}
              className="text-gold-500 font-semibold hover:text-gold-400 transition-colors"
            >
              {type === 'login' ? 'Register' : 'Sign In'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
