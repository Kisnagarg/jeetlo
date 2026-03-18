import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserGoal } from '../types';
import { Mascot } from '../components/Mascot';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LocationState {
  goal?: UserGoal;
}

export const CommitmentPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [goal, setGoal] = useState<UserGoal | null>(null);

  useEffect(() => {
    // Get goal from location state or localStorage
    const state = location.state as LocationState | null;
    
    if (state?.goal) {
      console.log('✅ Goal from location state:', state.goal);
      setGoal(state.goal);
      triggerConfetti();
    } else {
      // Fallback to localStorage
      const saved = localStorage.getItem('go_do_it_last_goal');
      if (saved) {
        try {
          const parsedGoal = JSON.parse(saved);
          console.log('✅ Goal from localStorage:', parsedGoal);
          setGoal(parsedGoal);
          triggerConfetti();
        } catch (e) {
          console.error('❌ Failed to parse saved goal:', e);
          navigate('/dashboard', { replace: true });
        }
      } else {
        console.warn('⚠️ No goal found, redirecting to dashboard');
        navigate('/dashboard', { replace: true });
      }
    }
  }, [location, navigate]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF7F50', '#FFD700', '#FF4500']
    });
  };

  if (!goal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <Mascot mood="excited" />
          <p className="font-bungee text-2xl text-navy-950 mt-6 animate-pulse">LOADING...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-green-50">
      <Mascot mood="happy" />
      <div className="w-full max-w-xl bg-white border-8 border-black rounded-[40px] p-12 text-center shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] mt-8">
        <CheckCircle2 className="mx-auto text-green-500 mb-6" size={80} />
        <h1 className="text-5xl font-bungee mb-4 text-navy-950">ITS OFFICIAL!</h1>
        
        <p className="text-2xl font-bold text-gray-700 mb-8 leading-relaxed">
          You are committed to: <br/>
          <span className="text-orange-500 font-bungee text-3xl break-words">
            "{goal.text || 'Your Goal'}"
          </span>
          <br/>
          by <span className="underline">{goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'TBD'}</span>
        </p>
        
        <div className="bg-gray-100 p-6 rounded-3xl border-4 border-black inline-block mb-8">
          <p className="font-bungee text-lg text-navy-950">
            FAILURE PENALTY: <span className="text-red-600">₹{Number(goal.amount) || 0}</span>
          </p>
        </div>
        
        <button 
          onClick={() => navigate('/dashboard', { replace: true })}
          className="w-full bg-navy-950 text-white font-bungee text-2xl py-6 rounded-3xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-3"
        >
          GO TO DASHBOARD
          <ArrowRight />
        </button>
      </div>
    </div>
  );
};
