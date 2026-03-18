import { useState, useEffect } from 'react';
import { UserGoal } from '../types';

const PENDING_GOAL_KEY = 'go_do_it_pending_goal';

export const usePendingGoal = () => {
  const [pendingGoal, setPendingGoal] = useState<Partial<UserGoal> | null>(null);

  // Load pending goal from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(PENDING_GOAL_KEY);
    if (saved) {
      try {
        setPendingGoal(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load pending goal:', e);
      }
    }
  }, []);

  // Save pending goal to localStorage
  const savePendingGoal = (goal: Partial<UserGoal>) => {
    try {
      localStorage.setItem(PENDING_GOAL_KEY, JSON.stringify(goal));
      setPendingGoal(goal);
    } catch (e) {
      console.error('Failed to save pending goal:', e);
    }
  };

  // Clear pending goal from localStorage
  const clearPendingGoal = () => {
    try {
      localStorage.removeItem(PENDING_GOAL_KEY);
      setPendingGoal(null);
    } catch (e) {
      console.error('Failed to clear pending goal:', e);
    }
  };

  return {
    pendingGoal,
    savePendingGoal,
    clearPendingGoal,
  };
};
