import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Plus, Menu, X } from 'lucide-react';

interface HeaderProps {
  onNewGoal?: () => void; // Kept for backward compatibility but not used
}

export const Header: React.FC<HeaderProps> = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleDashboard = () => {
    navigate('/dashboard', { replace: true });
    setMobileMenuOpen(false);
  };

  const handleHome = () => {
    if (user) {
      navigate('/dashboard', { replace: true });
    } else {
    navigate('/', { replace: true });
    }
    setMobileMenuOpen(false);
  };

  const handleNewGoal = () => {
    navigate('/new-goal', { replace: true });
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-black/5 p-4 sticky top-0 z-40 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={handleHome}
          className="text-2xl font-bungee text-[#111111] hover:opacity-80 transition-opacity"
        >
          GO <span className="text-[#3B82F6]">DO</span> IT
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4">
          {user && (
            <>
                <button
                onClick={handleNewGoal}
                  className="bg-[#111111] text-white font-bungee px-4 py-2 rounded-xl border border-black/5 text-sm hover:-translate-y-0.5 transition-transform flex items-center gap-2 shadow-[0_14px_35px_rgba(15,23,42,0.55)] hover:shadow-[0_18px_45px_rgba(15,23,42,0.75)]"
                >
                  <Plus size={16} />
                  NEW GOAL
                </button>
              <button
                onClick={handleDashboard}
                className="text-[#111111] font-bungee px-4 py-2 rounded-xl border border-black/10 hover:bg-slate-100 transition-colors"
              >
                DASHBOARD
              </button>
              <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-xl font-bungee font-bold shadow-[0_10px_25px_rgba(15,23,42,0.6)]">
                {user.email?.[0].toUpperCase() || '👤'}
              </div>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && user && (
        <div className="md:hidden mt-4 border-t border-black/10 pt-4 space-y-2">
            <button
            onClick={handleNewGoal}
              className="w-full bg-[#111111] text-white font-bungee px-4 py-2 rounded-xl border border-black/10 text-sm flex items-center gap-2 justify-center shadow-[0_14px_35px_rgba(15,23,42,0.55)]"
            >
              <Plus size={16} />
              NEW GOAL
            </button>
          <button
            onClick={handleDashboard}
            className="w-full text-[#111111] font-bungee px-4 py-2 rounded-xl border border-black/10 hover:bg-slate-100 transition-colors"
          >
            DASHBOARD
          </button>
          <button
            onClick={handleLogout}
            className="w-full text-red-600 font-bungee px-4 py-2 rounded-xl border-2 border-red-600 hover:bg-red-50 transition-colors flex items-center gap-2 justify-center"
          >
            <LogOut size={16} />
            LOGOUT
          </button>
        </div>
      )}
    </header>
  );
};
