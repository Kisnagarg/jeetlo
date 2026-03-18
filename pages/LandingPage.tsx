import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoalGrid } from '../components/GoalGrid';
import { MotivationalFloatingQuotes } from '../components/MotivationalFloatingQuotes';
import { Rocket, Zap, Sparkles } from 'lucide-react';
import { Footer } from '../components/Footer';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');

  // If user is logged in, redirect to dashboard
  // ONLY redirect if currently on landing page (/) to prevent redirects from other pages
  // Also check if we're coming from a payment flow (stored in sessionStorage)
  useEffect(() => {
    // Check if we just completed a payment (prevents redirect after payment on mobile)
    const justCompletedPayment = sessionStorage.getItem('payment_in_progress');
    if (justCompletedPayment) {
      console.log('💳 Payment just completed, clearing flag and staying on current page');
      sessionStorage.removeItem('payment_in_progress');
      return; // Don't redirect - let the payment flow handle navigation
    }

    if (user && location.pathname === '/') {
      console.log('👤 User logged in on landing page, redirecting to dashboard');
      navigate('/dashboard', { replace: true });
    }
  }, [user, location.pathname, navigate]);

  const handleStart = () => {
    setError('');
    if (!goal.trim()) {
      setError('YOU NEED A GOAL, CHAMP!');
      return;
    }
    // Navigate to commitment form
    navigate('/new-goal', { state: { initialGoal: goal } });
  };

  return (
    <div className="relative min-h-screen bg-[#F6F7F9] text-[#111111] font-nunito selection:bg-slate-300 overflow-hidden flex flex-col">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-3 bg-gray-200 z-50">
        <div className="h-full bg-[#111111] transition-all duration-500 ease-out" style={{ width: '0%' }} />
      </div>

      {/* Landing Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#f7f8fa] via-[#f7f8fa] to-[#eef1f4] p-6 pt-20 md:pt-24 pb-16 md:pb-24">
        {/* Subtle floating motivational quotes in the background */}
        <MotivationalFloatingQuotes />
        <div className="absolute top-10 right-10 flex gap-4">
          <button
            onClick={() => navigate('/login')}
            className="bg-white/95 border border-black/5 font-bungee px-6 py-2 rounded-2xl text-xs md:text-sm tracking-[0.18em] uppercase text-[#111111] hover:bg-[#111111] hover:text-white transition-all shadow-[0_10px_30px_rgba(15,23,42,0.20)]"
          >
            LOGIN
          </button>
        </div>

        <div className="absolute top-10 left-10 opacity-40 hidden lg:block">
          <Rocket size={120} className="rotate-12 text-[#3B82F6] drop-shadow-[0_18px_40px_rgba(15,23,42,0.45)]" />
        </div>

        <div className="flex flex-col items-center gap-4 md:gap-6 mb-10 md:mb-14">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bungee text-center drop-shadow-sm text-[#111111] tracking-tight">
            GO <span className="text-[#3B82F6]">DO</span> IT
          </h1>
          <p className="max-w-2xl text-center text-sm md:text-lg text-[#6B7280] font-semibold">
            Turn scary commitments into fun, high‑stakes challenges. Set a bold goal, put real money on the line, and let future you stay accountable.
          </p>
        </div>

        <div className="w-full max-w-2xl bg-white/95 backdrop-blur-xl border border-black/5 rounded-3xl md:rounded-[32px] p-8 md:p-12 shadow-[0_22px_60px_rgba(15,23,42,0.22)] hover:shadow-[0_26px_80px_rgba(15,23,42,0.32)] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
          <div className="flex flex-col gap-6">
            <input
              type="text"
              placeholder="What is your massive goal?"
              className="w-full text-2xl md:text-3xl font-bold p-6 border border-gray-200 rounded-3xl focus:border-[#111111] focus:ring-4 focus:ring-black/10 outline-none transition-all placeholder:text-gray-400 text-[#111111] bg-white/95"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
            />
            {error && <p className="text-red-500 font-bungee text-center animate-bounce">{error}</p>}
            <button
              onClick={handleStart}
              className="group relative bg-[#111111] hover:bg-black text-white font-bungee text-3xl py-6 px-10 rounded-3xl border border-transparent shadow-[0_18px_40px_rgba(15,23,42,0.6)] hover:shadow-[0_26px_70px_rgba(15,23,42,0.8)] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden"
            >
              <Zap className="group-hover:animate-pulse" />
              GO DO IT
              <Sparkles className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>

        <div className="mt-16 md:mt-20 text-center animate-bounce">
          <p className="font-bungee text-gray-500 uppercase tracking-[0.3em] text-xs md:text-sm">
            SCROLL FOR INSPIRATION
          </p>
          <div className="w-1 h-12 bg-gray-500/80 mx-auto rounded-full mt-3" />
        </div>
      </section>

      {/* Inspiration Grid */}
      <div>
        <GoalGrid
          onSelect={(selectedGoal) => {
            setGoal(selectedGoal);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>

      {/* Credibility & Payments Info */}
      <section className="mt-16 md:mt-20 px-6 pb-20">
        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-[2fr,1.2fr]">
          <div className="bg-[#050608] text-white rounded-3xl p-6 md:p-8 border border-black/10 shadow-[0_22px_60px_rgba(15,23,42,0.40)]">
            <p className="font-bungee text-[10px] tracking-[0.28em] text-gray-400 uppercase mb-3">
              TRUSTED EXPERIENCE
            </p>
            <h3 className="text-xl md:text-2xl font-bungee mb-3">
              Secure commitment-based payments
            </h3>
            <p className="text-sm md:text-base text-gray-200 font-semibold leading-relaxed mb-4">
              When enabled, payments are processed securely by trusted payment
              partners. Your commitment amount is only charged if you fail your
              agreed goal, and your data is handled with care.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-bungee uppercase tracking-[0.2em] text-gray-300">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                Secure payments powered by trusted partners
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/40 text-emerald-200">
                We respect your privacy
              </span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-7 border border-black/5 shadow-[0_18px_45px_rgba(15,23,42,0.16)]">
            <p className="font-bungee text-[10px] tracking-[0.28em] text-gray-500 uppercase mb-4">
              ACCEPTED PAYMENTS
            </p>
            <div className="grid grid-cols-3 gap-3 text-center text-xs font-bungee">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 py-4 flex flex-col items-center justify-center gap-2">
                <span className="text-2xl">💠</span>
                <span className="text-gray-700 tracking-[0.12em] uppercase">
                  UPI
                </span>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50 py-4 flex flex-col items-center justify-center gap-2">
                <span className="text-2xl">💳</span>
                <span className="text-gray-700 tracking-[0.12em] uppercase">
                  Cards
                </span>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50 py-4 flex flex-col items-center justify-center gap-2">
                <span className="text-2xl">🏦</span>
                <span className="text-gray-700 tracking-[0.12em] uppercase">
                  Netbanking
                </span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center gap-2">
              <svg width="18" height="18" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="64" height="64" rx="12" fill="#072654" />
                <path d="M38.5 12L22 36.5h13L27.5 52l22-27H36L38.5 12z" fill="#3395FF" />
              </svg>
              <span className="text-[11px] text-gray-500 font-bold tracking-wide">
                Secured by <span className="text-[#072654]">Razorpay</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
