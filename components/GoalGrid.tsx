
import React from 'react';
import { PRESET_GOALS } from '../constants';

interface GoalGridProps {
  onSelect: (goal: string) => void;
}

export const GoalGrid: React.FC<GoalGridProps> = ({ onSelect }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-4xl font-bungee text-center mb-12 text-navy-900">NEED INSPIRATION?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRESET_GOALS.map((goal) => (
          <button
            key={goal.id}
            onClick={() => onSelect(goal.title)}
            className="group relative h-64 overflow-hidden rounded-3xl border-4 border-black transition-all hover:-translate-y-2 active:scale-95 bg-white"
          >
            <img 
              src={goal.image} 
              alt={goal.title}
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
            />
            <div className={`absolute inset-0 ${goal.color} opacity-50 mix-blend-multiply`} />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {goal.emoji}
              </span>
              <span className={`text-2xl font-bungee ${goal.textColor} drop-shadow-md leading-tight`}>
                {goal.title}
              </span>
            </div>
            {/* Hover Shine Effect */}
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
          </button>
        ))}
      </div>
    </div>
  );
};
