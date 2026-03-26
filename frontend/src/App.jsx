import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './LoginPage';
import CommuterDashboard from './CommuterDashboard';
import ManagementHome from './ManagementHome';
import { CommuterRoute, ManagementRoute } from './components/ProtectedRoute';

// Import other pages
import RoutePage from './RoutePage';
import NotificationPage from './NotificationPage';
import IssuesPage from './IssuesPage';
import Analytics from './pages/management/Analytics';
import TeamStatus from './pages/management/TeamStatus';
import NewIncident from './pages/management/NewIncident';
import ViewIncidents from './pages/management/ViewIncidents';
import AddLanes from './pages/management/AddLanes';
import LiveTrafficDashboard from './pages/management/LiveTrafficDashboard';
import ManagementDashboard from './pages/management/ManagementDashboard';


const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Protected Commuter Routes */}

            {/* Primary dashboard route */}
            <Route
              path="/commuter-dashboard"
              element={
                <CommuterRoute>
                  <CommuterDashboard />
                </CommuterRoute>
              }
            />

            {/* Aliases used by navigate() calls inside components */}
            <Route
              path="/dashboard"
              element={
                <CommuterRoute>
                  <CommuterDashboard />
                </CommuterRoute>
              }
            />
            <Route
              path="/home"
              element={
                <CommuterRoute>
                  <CommuterDashboard />
                </CommuterRoute>
              }
            />

            <Route
              path="/route"
              element={
                <CommuterRoute>
                  <RoutePage />
                </CommuterRoute>
              }
            />
            <Route
              path="/routes"
              element={
                <CommuterRoute>
                  <RoutePage />
                </CommuterRoute>
              }
            />
            <Route
              path="/notifications"
              element={
                <CommuterRoute>
                  <NotificationPage />
                </CommuterRoute>
              }
            />
            <Route
              path="/issues"
              element={
                <CommuterRoute>
                  <IssuesPage />
                </CommuterRoute>
              }
            />

            {/* Protected Management Routes */}
            <Route
              path="/management-home"
              element={
                <ManagementRoute>
                  <ManagementHome />
                </ManagementRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ManagementRoute>
                  <Analytics />
                </ManagementRoute>
              }
            />
            <Route
              path="/team-status"
              element={
                <ManagementRoute>
                  <TeamStatus />
                </ManagementRoute>
              }
            />
            <Route
              path="/new-incident"
              element={
                <ManagementRoute>
                  <NewIncident />
                </ManagementRoute>
              }
            />
            <Route
              path="/view-incidents"
              element={
                <ManagementRoute>
                  <ViewIncidents />
                </ManagementRoute>
              }
            />
            <Route
              path="/add-lanes"
              element={
                <ManagementRoute>
                  <AddLanes />
                </ManagementRoute>
              }
            />

            <Route
              path="/management-dashboard"
              element={
                <ManagementRoute>
                  <ManagementDashboard />
                </ManagementRoute>
              }
            />
            <Route
              path="/live-traffic"
              element={
                <ManagementRoute>
                  <LiveTrafficDashboard />
                </ManagementRoute>
              }
            />

            {/* Catch all - redirect to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;