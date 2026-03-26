import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const location = useLocation();

  // Wait for AuthContext to finish checking localStorage
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-cyan-500 text-xl font-bold animate-pulse">Loading...</div>
      </div>
    );
  }

  // Check if user is authenticated
  if (!isAuthenticated) {
    // Redirect to login with return URL
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if specific role is required
  if (requiredRole && user?.role !== requiredRole) {
    // Show Access Denied screen
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">🚫</div>
          <h1 className="text-3xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-300 mb-6">
            {user?.role === 'commuter' 
              ? "You don't have permission to access management pages."
              : "You don't have permission to access commuter pages."
            }
          </p>
          <div className="space-y-4">
            <button
              onClick={() => window.location.href = `/${user?.role}-dashboard`}
              className="w-full px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
            >
              Go to {user?.role === 'commuter' ? 'Commuter' : 'Management'} Dashboard
            </button>
            <button
              onClick={() => window.location.href = '/login'}
              className="w-full px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // User is authenticated and has correct role, render children
  return children;
};

// Role-specific protected route components
export const CommuterRoute = ({ children }) => {
  return <ProtectedRoute requiredRole="commuter">{children}</ProtectedRoute>;
};

export const ManagementRoute = ({ children }) => {
  return <ProtectedRoute requiredRole="management">{children}</ProtectedRoute>;
};

export default ProtectedRoute;
