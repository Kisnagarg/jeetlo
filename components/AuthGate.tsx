import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Mascot } from './Mascot';
import { Mail, Lock, Zap, ArrowRight } from 'lucide-react';

interface AuthGateProps {
  onAuthSuccess: () => void;
  onSkip?: () => void;
}

type AuthMode = 'login' | 'signup';

export const AuthGate: React.FC<AuthGateProps> = ({ onAuthSuccess, onSkip }) => {
  const [mode, setMode] = useState<AuthMode>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email || !password) {
        throw new Error('Email and password required');
      }

      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      onAuthSuccess();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setError('');
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onAuthSuccess();
    } catch (err: any) {
      setError(err.message || 'Google authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Mascot */}
        <div className="flex justify-center mb-8">
          <Mascot emotion="excited" scale={0.8} />
        </div>

        {/* Card */}
        <div className="bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bungee text-navy-950 mb-2">LOCK IN YOUR COMMITMENT!</h1>
            <p className="text-sm font-bold text-gray-600 uppercase tracking-tight">
              Create an account to track your goal
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-100 border-2 border-red-500 rounded-xl">
              <p className="text-red-700 font-bold text-sm">{error}</p>
            </div>
          )}

          {/* Google Button */}
          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full mb-6 bg-white border-3 border-black text-black font-bungee py-4 px-4 rounded-2xl hover:bg-gray-50 disabled:opacity-50 flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all text-sm"
          >
            <span>🔐</span>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 border-2 border-black" />
            <span className="font-bungee text-xs text-gray-600">OR</span>
            <div className="flex-1 border-2 border-black" />
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleEmailAuth} className="space-y-4 mb-6">
            {/* Email Input */}
            <div className="relative">
              <label className="block text-xs font-bungee text-gray-700 mb-2 uppercase">Email</label>
              <div className="flex items-center gap-2 bg-white border-3 border-black rounded-xl px-4 py-3">
                <Mail size={20} className="text-orange-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 bg-transparent font-bold text-sm outline-none"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="relative">
              <label className="block text-xs font-bungee text-gray-700 mb-2 uppercase">Password</label>
              <div className="flex items-center gap-2 bg-white border-3 border-black rounded-xl px-4 py-3">
                <Lock size={20} className="text-orange-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="flex-1 bg-transparent font-bold text-sm outline-none"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-bungee py-4 px-6 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] disabled:shadow-none active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2 text-sm"
            >
              {loading ? 'Loading...' : mode === 'signup' ? 'Create Account' : 'Sign In'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          {/* Toggle Auth Mode */}
          <div className="text-center text-xs font-bold text-gray-600">
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="text-orange-600 hover:text-orange-700 underline font-bungee"
                  disabled={loading}
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don't have an account?{' '}
                <button
                  onClick={() => setMode('signup')}
                  className="text-orange-600 hover:text-orange-700 underline font-bungee"
                  disabled={loading}
                >
                  Create One
                </button>
              </>
            )}
          </div>

          {/* Skip Button */}
          {onSkip && (
            <button
              onClick={onSkip}
              disabled={loading}
              className="w-full mt-6 text-xs font-bold text-gray-500 hover:text-gray-700 underline"
            >
              Continue as guest (won't save goals)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
