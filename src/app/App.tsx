import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/app/contexts/AuthContext';
import { Navigation } from '@/app/components/Navigation';
import { LandingPage } from '@/app/pages/LandingPage';
import { SignInPage } from '@/app/pages/SignInPage';
import { SignUpPage } from '@/app/pages/SignUpPage';
import { EmployeeDashboard } from '@/app/pages/EmployeeDashboard';
import { CompanyDashboard } from '@/app/pages/CompanyDashboard';
import { MentalHealthTips } from '@/app/pages/MentalHealthTips';
import { PersonalizedActivities } from '@/app/pages/PersonalizedActivities';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
}

function DashboardRouter() {
  const { user } = useAuth();
  
  if (user?.type === 'company') {
    return <CompanyDashboard />;
  }
  
  return <EmployeeDashboard />;
}

function AppContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
        <Route path="/signin" element={user ? <Navigate to="/dashboard" /> : <SignInPage />} />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <SignUpPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardRouter />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tips"
          element={
            <ProtectedRoute>
              <MentalHealthTips />
            </ProtectedRoute>
          }
        />
        <Route
          path="/activities"
          element={
            <ProtectedRoute>
              <PersonalizedActivities />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}
