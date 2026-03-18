import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { AppLayout } from '../components/AppLayout';
import { LandingPage } from '../pages/LandingPage';
import { DashboardPage } from '../pages/DashboardPage';
import { CommitmentForm } from '../components/CommitmentForm';
import { CommitmentPage } from '../pages/CommitmentPage';
import { AuthGate } from '../components/AuthGate';
import { TermsPage } from '../pages/TermsPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { RefundPolicyPage } from '../pages/RefundPolicyPage';
import { ContactPage } from '../pages/ContactPage';

const AppRoutes = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🦁</div>
          <p className="font-bungee text-2xl text-navy-950 animate-pulse">LOADING...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes - No Header */}
      <Route path="/" element={<LandingPage />} />
      <Route 
        path="/login" 
        element={<AuthGate onAuthSuccess={() => navigate('/dashboard')} />} 
      />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/refund-policy" element={<RefundPolicyPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* Protected Routes - With AppLayout (includes Header) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
            <DashboardPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/commitment"
        element={
          <ProtectedRoute>
            <AppLayout>
            <CommitmentPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/new-goal"
        element={
          <ProtectedRoute>
            <AppLayout>
            <CommitmentForm />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export const Router = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
};
