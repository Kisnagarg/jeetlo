import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mascot } from './Mascot';
import { GoalGrid } from './GoalGrid';
import { AuthGate } from './AuthGate';
import { UserGoal } from '../types';
import { saveGoal } from '../lib/firestore';
import { AVATARS } from '../constants';
import { usePendingGoal } from '../hooks/usePendingGoal';
import { Rocket, Zap, Calendar, User, ShieldCheck, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

type CommitmentStep = 'GOAL' | 'DEADLINE' | 'STAKES' | 'IDENTITY' | 'PAYMENT' | 'SUCCESS';

export const CommitmentForm: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState<CommitmentStep>('GOAL');
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [error, setError] = useState('');
  const { pendingGoal, savePendingGoal, clearPendingGoal } = usePendingGoal();

  const [formGoal, setFormGoal] = useState<Partial<UserGoal>>({
    text: pendingGoal?.text || '',
    deadline: pendingGoal?.deadline || '',
    amount: pendingGoal?.amount ? Number(pendingGoal.amount) : 100,
    email: pendingGoal?.email || user?.email || '',
    avatar: pendingGoal?.avatar || AVATARS[0]
  });

  const steps: CommitmentStep[] = ['GOAL', 'DEADLINE', 'STAKES', 'IDENTITY', 'PAYMENT'];
  const currentStepIndex = steps.indexOf(currentStep);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#111111', '#6B7280', '#3B82F6']
    });
  };

  const nextStep = async () => {
    setError('');
    
    if (currentStep === 'GOAL') {
      if (!formGoal.text?.trim()) {
        setError('YOU NEED A GOAL, CHAMP!');
        return;
      }
      setCurrentStep('DEADLINE');
    } else if (currentStep === 'DEADLINE') {
      if (!formGoal.deadline) {
        setError('CHOOSE A DATE!');
        return;
      }
      setCurrentStep('STAKES');
    } else if (currentStep === 'STAKES') {
      setCurrentStep('IDENTITY');
    } else if (currentStep === 'IDENTITY') {
      if (!formGoal.email?.includes('@')) {
        setError('REAL EMAIL PLEASE!');
        return;
      }
      // Save pending goal
      savePendingGoal(formGoal);
      setCurrentStep('PAYMENT');
    } else if (currentStep === 'PAYMENT') {
      if (!user) {
        // Show auth gate if not logged in
        setShowAuthGate(true);
        return;
      }
      // User logged in, save goal
      await saveGoalToFirestore();
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const saveGoalToFirestore = async () => {
    if (!user) {
      setError('User not authenticated');
      return;
    }

    try {
      const newGoal: UserGoal = {
        id: Math.random().toString(36).substr(2, 9),
        text: formGoal.text!,
        deadline: formGoal.deadline!,
        amount: Number(formGoal.amount) || 100, // Ensure amount is a number
        email: formGoal.email!,
        avatar: formGoal.avatar!,
        status: 'open',
        createdAt: Date.now(),
        userId: user.uid
      };

      console.log('💰 Amount in goal:', newGoal.amount, 'Type:', typeof newGoal.amount);
      console.log('📤 Saving to Firestore:', newGoal);

      // Save to Firestore
      await saveGoal(newGoal);

      // Save to localStorage for commitment page
      localStorage.setItem('go_do_it_last_goal', JSON.stringify(newGoal));

      // Clear pending goal
      clearPendingGoal();

      // Reset form
      setFormGoal({
        text: '',
        deadline: '',
        amount: 100, // Default minimum stake
        email: user.email || '',
        avatar: AVATARS[0]
      });

      triggerConfetti();
      setCurrentStep('SUCCESS');
      console.log('✅ Goal saved successfully:', newGoal);

      // Navigate to commitment page
      setTimeout(() => {
        navigate('/commitment', { state: { goal: newGoal } });
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to save goal');
      console.error('❌ Error saving goal:', err);
    }
  };

  const handleAuthSuccess = () => {
    console.log('🔐 Auth successful, saving pending goal');
    setShowAuthGate(false);
    // onAuthStateChanged will handle goal save
  };

  if (showAuthGate) {
    return (
      <AuthGate 
        onAuthSuccess={handleAuthSuccess}
        onSkip={() => setShowAuthGate(false)}
      />
    );
  }

  const getEmojiForStakes = (val: number) => {
    if (val < 50) return '😄';
    if (val < 200) return '😬';
    return '😱';
  };

  const getMicroCopy = () => {
    switch(currentStep) {
      case 'GOAL': return "Nice. You're serious.";
      case 'DEADLINE': return "Only legends set deadlines.";
      case 'STAKES': return "Future you is smiling already.";
      case 'IDENTITY': return "Welcome to the elite club.";
      default: return "LFG!";
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#111111] font-nunito selection:bg-slate-300">

      {/* Progress Bar */}
      {currentStepIndex >= 0 && (
        <div className="fixed top-16 left-0 w-full h-3 bg-gray-200 z-40">
          <div 
            className="h-full bg-[#111111] transition-all duration-500 ease-out"
            style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
          />
        </div>
      )}

      {/* Form Steps */}
      {currentStep !== 'SUCCESS' && (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#F6F7F9] pt-32">
          <Mascot mood={error ? 'determined' : 'excited'} />
          
          <div className="w-full max-w-xl bg-white border border-black/5 rounded-[32px] p-10 shadow-[0_22px_60px_rgba(15,23,42,0.18)] relative overflow-hidden mt-8">
            <p className="text-[#6B7280] font-bungee text-xs mb-4 tracking-[0.25em] uppercase">{getMicroCopy()}</p>
            
            {currentStep === 'GOAL' && (
              <div className="space-y-6">
                <h2 className="text-4xl font-bungee text-[#111111]">WHAT DO YOU WANT?</h2>
                <input 
                  type="text" 
                  placeholder="e.g. Finish marathon"
                  className="w-full text-2xl font-bold p-6 border border-gray-200 rounded-3xl focus:border-[#111111] focus:ring-4 focus:ring-black/10 outline-none transition-all bg-white/90 text-[#111111] placeholder:text-gray-400"
                  value={formGoal.text}
                  onChange={(e) => setFormGoal({...formGoal, text: e.target.value})}
                />
              </div>
            )}

            {currentStep === 'DEADLINE' && (
              <div className="space-y-6">
                <h2 className="text-4xl font-bungee text-[#111111]">WHEN WILL YOU FINISH?</h2>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={32} />
                  <input 
                    type="date"
                    className="w-full text-2xl font-bold p-6 pl-16 border border-gray-200 rounded-3xl outline-none focus:border-[#111111] focus:ring-4 focus:ring-black/10 bg-white/90 text-[#111111]"
                    value={formGoal.deadline}
                    onChange={(e) => setFormGoal({...formGoal, deadline: e.target.value})}
                  />
                </div>
              </div>
            )}

            {currentStep === 'STAKES' && (
              <div className="space-y-8">
                <h2 className="text-4xl font-bungee text-center uppercase tracking-tight text-[#111111]">MAKE IT REAL</h2>
                <div className="bg-gray-50 p-8 rounded-3xl border border-dashed border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-6xl">{getEmojiForStakes(formGoal.amount || 100)}</span>
                    <span className="text-5xl font-bungee text-[#111111]">₹{formGoal.amount}</span>
                  </div>
                  <input 
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    className="w-full h-4 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-[#111111]"
                    value={formGoal.amount || 100}
                    onChange={(e) => setFormGoal({...formGoal, amount: Number(e.target.value)})}
                  />
                  <p className="text-sm text-center mt-4 text-gray-500 font-bold uppercase tracking-tight">YOU PAY IF YOU FAIL YOUR DEADLINE</p>
                </div>
              </div>
            )}

            {currentStep === 'IDENTITY' && (
              <div className="space-y-8">
                <h2 className="text-4xl font-bungee text-center uppercase tracking-tight text-[#111111]">WHO ARE YOU?</h2>
                <div className="grid grid-cols-4 gap-4">
                  {AVATARS.map((a) => (
                    <button 
                      key={a}
                      onClick={() => setFormGoal({...formGoal, avatar: a})}
                      className={`text-4xl p-4 rounded-2xl border-2 transition-all ${formGoal.avatar === a ? 'border-[#111111] bg-slate-100 scale-110 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={28} />
                  <input 
                    type="email"
                    placeholder="Your Email"
                    className="w-full text-xl font-bold p-6 pl-14 border border-gray-200 rounded-3xl outline-none focus:border-[#111111] focus:ring-4 focus:ring-black/10 bg-white/90 text-[#111111] placeholder:text-gray-400"
                    value={formGoal.email}
                    onChange={(e) => setFormGoal({...formGoal, email: e.target.value})}
                  />
                </div>
              </div>
            )}

            {currentStep === 'PAYMENT' && (
              <div className="space-y-6">
                <h2 className="text-4xl font-bungee uppercase tracking-tight text-[#111111]">LOCK IT IN</h2>
                <div className="bg-[#111111] text-white p-6 rounded-3xl border border-black/10 relative">
                  <div className="flex justify-between items-center mb-6">
                    <ShieldCheck className="text-green-400" size={32} />
                    <span className="text-xs font-bungee opacity-70 uppercase tracking-widest text-white">SECURE PAYMENT</span>
                  </div>
                  <p className="mt-4 text-[10px] text-white/70 text-center uppercase tracking-widest leading-relaxed">Only charged if you fail your deadline of {formGoal.deadline}</p>
                </div>
              </div>
            )}

            {error && <p className="text-red-500 font-bungee text-center mt-6 animate-pulse">{error}</p>}

            <button 
              onClick={nextStep}
              className="mt-8 w-full bg-[#111111] hover:bg-black text-white font-bungee text-2xl py-6 rounded-3xl border border-black/10 shadow-[0_20px_55px_rgba(15,23,42,0.55)] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              {currentStep === 'PAYMENT' ? 'CONFIRM COMMITMENT' : (currentStep === 'STAKES' ? 'SET MY STAKES' : '⚡ I\'M COMMITTED')}
              <ArrowRight />
            </button>
            
            <button 
              onClick={() => navigate('/dashboard')}
              className="mt-4 w-full text-gray-500 font-bold text-sm uppercase hover:underline hover:text-navy-950"
            >
              CANCEL
            </button>
          </div>
        </div>
      )}

      {/* Success Screen */}
      {currentStep === 'SUCCESS' && (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#F6F7F9] pt-32">
          <Mascot mood="happy" />
          <div className="w-full max-w-xl bg-white border border-black/5 rounded-[32px] p-12 text-center shadow-[0_22px_60px_rgba(15,23,42,0.18)] mt-8">
            <CheckCircle2 className="mx-auto text-green-500 mb-6" size={80} />
            <h1 className="text-5xl font-bungee mb-4 text-[#111111]">ITS OFFICIAL!</h1>
            <p className="text-2xl font-bold text-gray-700 mb-8 leading-relaxed">
              You are committed to: <br/>
              <span className="text-[#3B82F6] font-bungee text-3xl">"{formGoal.text}"</span><br/>
              by <span className="underline">{formGoal.deadline}</span>
            </p>
            <div className="bg-gray-100 p-6 rounded-3xl border border-black/5 inline-block mb-8">
              <p className="font-bungee text-lg text-[#111111]">FAILURE PENALTY: <span className="text-red-600">₹{formGoal.amount || 100}</span></p>
            </div>
            
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full bg-[#111111] text-white font-bungee text-2xl py-6 rounded-3xl border border-black/10 shadow-[0_20px_55px_rgba(15,23,42,0.55)] hover:-translate-y-1 active:translate-y-0 transition-all"
            >
              GO TO DASHBOARD
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
