import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    navigate(path);
  };

  return (
    <footer className="bg-[#050608] text-white border-t border-white/5 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-sm space-y-3">
            <h2 className="text-xl font-bungee tracking-tight">
              GO <span className="text-[#3B82F6]">DO</span> IT
            </h2>
            <p className="text-sm text-gray-300 font-semibold leading-relaxed">
             A structured accountability platform designed to help individuals commit to goals and follow through with discipline.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <p className="font-bungee text-xs tracking-[0.18em] text-gray-400 uppercase">
                LEGAL
              </p>
              <button
                onClick={() => handleNav('/terms')}
                className="block text-left text-gray-200 hover:text-white hover:underline font-semibold"
              >
                Terms of Use
              </button>
              <button
                onClick={() => handleNav('/privacy')}
                className="block text-left text-gray-200 hover:text-white hover:underline font-semibold"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleNav('/refund-policy')}
                className="block text-left text-gray-200 hover:text-white hover:underline font-semibold"
              >
                Refund Policy
              </button>
            </div>

            <div className="space-y-3">
              <p className="font-bungee text-xs tracking-[0.18em] text-gray-400 uppercase">
                SUPPORT
              </p>
              <button
                onClick={() => handleNav('/contact')}
                className="block text-left text-gray-200 hover:text-white hover:underline font-semibold"
              >
                Contact
              </button>
              <p className="text-gray-300 font-semibold break-all">
                goodoit123@gmail.com
              </p>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <p className="font-bungee text-xs tracking-[0.18em] text-gray-400 uppercase">
                TRUST &amp; SAFETY
              </p>
              <p className="text-gray-300 text-sm font-semibold leading-relaxed">
              Commitment contributions are processed securely through trusted payment partners. We prioritize transparency, security, and responsible use.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 font-semibold text-center md:text-left">
            © {new Date().getFullYear()} Go Do It. All rights reserved.
          </p>
          <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-[0.18em] text-center md:text-right">
            Built for accountability – not gambling or speculative use.
          </p>
        </div>
      </div>
    </footer>
  );
};

