
import React from 'react';

export const Mascot: React.FC<{ mood?: 'happy' | 'determined' | 'excited' }> = ({ mood = 'determined' }) => {
  return (
    <div className="relative w-48 h-48 md:w-64 md:h-64 animate-float">
      {/* Cartoon Character Body */}
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
        {/* Head */}
        <circle cx="100" cy="100" r="80" fill="#FF7F50" stroke="#2D3436" strokeWidth="8" />
        {/* Eyes */}
        <g>
          <circle cx="70" cy="85" r="10" fill="white" stroke="#2D3436" strokeWidth="4" />
          <circle cx="130" cy="85" r="10" fill="white" stroke="#2D3436" strokeWidth="4" />
          <circle cx="70" cy="85" r="4" fill="#2D3436" />
          <circle cx="130" cy="85" r="4" fill="#2D3436" />
        </g>
        {/* Mouth */}
        {mood === 'determined' && (
          <path d="M70 130 Q100 120 130 130" stroke="#2D3436" strokeWidth="6" fill="none" strokeLinecap="round" />
        )}
        {mood === 'excited' && (
          <path d="M70 130 Q100 160 130 130" stroke="#2D3436" strokeWidth="6" fill="none" strokeLinecap="round" />
        )}
        {mood === 'happy' && (
          <path d="M70 135 Q100 145 130 135" stroke="#2D3436" strokeWidth="6" fill="none" strokeLinecap="round" />
        )}
        {/* Super Cape (animated) */}
        <path d="M20 100 Q-20 140 20 180" stroke="#FFD700" strokeWidth="12" fill="none" />
        {/* Sweat Drop for hustle */}
        <path d="M150 60 Q155 50 160 60 Q155 70 150 60" fill="#87CEEB" stroke="#2D3436" strokeWidth="2" />
      </svg>
      {/* Motivational Bubble */}
      <div className="absolute -top-4 -right-8 bg-white border-4 border-black p-3 rounded-2xl shadow-xl transform rotate-12">
        <p className="font-bungee text-sm">YOU GOT THIS!</p>
      </div>
    </div>
  );
};
