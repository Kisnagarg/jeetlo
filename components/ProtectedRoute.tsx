import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();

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

  if (!user) {
    console.log('🔒 Protected route: user not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
