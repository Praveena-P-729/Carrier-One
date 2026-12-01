import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-brand-navy-950">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-brand-electric-500 animate-spin mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Verifying security credentials...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Context-sensitive redirect based on portal requested
    const path = location.pathname;
    let loginTarget = '/portal-select';
    if (path.startsWith('/student')) {
      loginTarget = '/student/login';
    } else if (path.startsWith('/recruiter')) {
      loginTarget = '/recruiter/login';
    }
    return <Navigate to={loginTarget} state={{ from: location }} replace />;
  }

  // Strict cross-portal role protection
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    const authorizedDashboard =
      role === 'student'
        ? '/student/dashboard'
        : role === 'recruiter'
        ? '/recruiter/dashboard'
        : '/dashboard/admin';

    return <Navigate to={authorizedDashboard} replace />;
  }

  return children;
};

export default ProtectedRoute;
