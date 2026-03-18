import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Dashboard } from '../components/Dashboard';
import { UserGoal, GoalStatus } from '../types';
import { getGoalsByUserId, updateGoalStatus, deleteGoal } from '../lib/firestore';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [goals, setGoals] = useState<UserGoal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load goals from Firestore filtered by userId
    const loadGoals = async () => {
      if (!user?.uid) {
        console.warn('⚠️ No user UID, cannot load goals');
        setLoading(false);
        return;
      }

      try {
        console.log('📥 Loading goals for user:', user.uid);
        const userGoals = await getGoalsByUserId(user.uid);
        console.log('✅ Goals loaded:', userGoals.length);
        setGoals(userGoals);
      } catch (error) {
        console.error('❌ Error loading goals:', error);
      } finally {
        setLoading(false);
      }
    };

    loadGoals();
  }, [user]);

  const handleUpdateStatus = async (id: string, status: GoalStatus) => {
    try {
      console.log('🔄 Updating goal status:', id, status);
      await updateGoalStatus(id, status);
      setGoals(prev => prev.map(g => g.id === id ? { ...g, status } : g));
      console.log('✅ Goal status updated');
    } catch (error) {
      console.error('❌ Error updating goal status:', error);
    }
  };

  const handleDeleteGoal = async (id: string) => {
    try {
      console.log('🗑️ Deleting goal:', id);
      await deleteGoal(id);
      setGoals(prev => prev.filter(g => g.id !== id));
      console.log('✅ Goal deleted');
    } catch (error) {
      console.error('❌ Error deleting goal:', error);
    }
  };

  const handleNewGoal = () => {
    console.log('🆕 Starting new goal');
    navigate('/new-goal', { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🦁</div>
          <p className="font-bungee text-2xl text-navy-950 animate-pulse">LOADING YOUR COMMITMENTS...</p>
        </div>
      </div>
    );
  }

  return (
    <Dashboard
      goals={goals}
      onUpdateStatus={handleUpdateStatus}
      onDeleteGoal={handleDeleteGoal}
      onNewGoal={handleNewGoal}
      userId={user?.uid || ''}
    />
  );
};
