import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Navbar from './components/Navbar';

// Lazy load pages for better performance
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const UserProfile = React.lazy(() => import('./pages/UserProfile'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const ReportAnalyzer = React.lazy(() => import('./pages/ReportAnalyzer'));
const HospitalFinder = React.lazy(() => import('./pages/HospitalFinder'));
const SchemeChecker = React.lazy(() => import('./pages/SchemeChecker'));
const Chatbot = React.lazy(() => import('./pages/Chatbot'));
const MedicineChecker = React.lazy(() => import('./pages/MedicineChecker'));
const ASHAWorker = React.lazy(() => import('./pages/ASHAWorker'));
const Login = React.lazy(() => import('./pages/Login'));
const Signup = React.lazy(() => import('./pages/Signup'));
const ForgotPassword = React.lazy(() => import('./pages/ForgotPassword'));

// Loading Component - Enhanced
function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Background floaters */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-40 h-40 bg-blue-400 rounded-full opacity-10 filter blur-3xl float"></div>
        <div className="absolute bottom-32 right-10 w-52 h-52 bg-indigo-400 rounded-full opacity-10 filter blur-3xl float-slow"></div>
      </div>

      <div className="text-center relative z-10">
        {/* Animated logo */}
        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl float">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
        
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
          MediNest
        </h1>
        
        {/* Animated dots */}
        <div className="flex justify-center gap-2 mb-6">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
        
        <p className="text-gray-600 font-semibold">Loading Professional Healthcare Platform...</p>
      </div>
    </div>
  );
}

// Protected Route Component
function ProtectedRoute({ children, isAuthenticated }) {
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  
  if (!clientId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-100 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-48 h-48 bg-red-300 rounded-full opacity-10 filter blur-3xl float"></div>
        </div>
        
        <div className="text-center p-8 bg-white rounded-3xl shadow-2xl border-l-8 border-red-500 relative z-10">
          <div className="text-7xl mb-6">⚠️</div>
          <h1 className="text-4xl font-bold text-red-800 mb-3">Configuration Error</h1>
          <p className="text-red-600 text-lg mb-6">Google Client ID is missing from environment variables</p>
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6">
            <code className="text-sm text-gray-800 font-mono">
              VITE_GOOGLE_CLIENT_ID not found in .env
            </code>
          </div>
          <p className="text-gray-600 mb-6">Please create a <span className="font-bold">.env</span> file in the frontend directory with your Google OAuth Client ID.</p>
          <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Go to Google Cloud Console</a>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold hover:shadow-lg transition-all"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          {user && <Navbar user={user} setUser={setUser} />}
          
          <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                {/* Landing Page - for everyone */}
                <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
                
                {/* Auth Routes */}
                <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
                <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <Signup />} />
                <Route path="/forgot-password" element={user ? <Navigate to="/dashboard" /> : <ForgotPassword />} />

                {/* Protected Routes */}
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/profile" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <UserProfile user={user} setUser={setUser} />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/report-analyzer" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <ReportAnalyzer />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/hospitals" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <HospitalFinder />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/schemes" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <SchemeChecker />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/chatbot" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <Chatbot />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/medicine-checker" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <MedicineChecker />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/asha-worker" 
                  element={
                    <ProtectedRoute isAuthenticated={!!user}>
                      <ASHAWorker />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Fallback */}
                <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} />} />
              </Routes>
            </Suspense>
        </div>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
