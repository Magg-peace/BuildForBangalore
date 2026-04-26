import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { LanguageProvider } from './i18n/LanguageContext';
import Navbar from './components/Navbar';

// Core Features - ASHA Portal
const ASHADashboard = React.lazy(() => import('./pages/ASHA/Dashboard'));
const PatientPlan = React.lazy(() => import('./pages/ASHA/PatientPlan'));
const RouteMap = React.lazy(() => import('./pages/ASHA/RouteMap'));

// Core Features - Mother Portal
const MotherHome = React.lazy(() => import('./pages/Mother/Home'));
const MotherReportAnalyzer = React.lazy(() => import('./pages/Mother/ReportAnalyzer'));
const MotherNutrition = React.lazy(() => import('./pages/Mother/Nutrition'));

// Existing Pages (Support Layer)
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
const MotherDashboard = React.lazy(() => import('./pages/MotherDashboard'));
const ASHAVoiceDashboard = React.lazy(() => import('./pages/ASHAVoiceDashboard'));

// Loading Component - Enhanced
function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-40 h-40 bg-blue-400 rounded-full opacity-10 filter blur-3xl float"></div>
        <div className="absolute bottom-32 right-10 w-52 h-52 bg-indigo-400 rounded-full opacity-10 filter blur-3xl float-slow"></div>
      </div>
      <div className="text-center relative z-10">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl float">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">MediNest</h1>
        <div className="flex justify-center gap-2 mb-6">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
        <p className="text-gray-600 font-semibold">Loading Decision Support System...</p>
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

  if (loading) return <LoadingSpinner />;

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  if (!clientId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-100 p-4">
        <div className="text-center p-8 bg-white rounded-3xl shadow-2xl border-l-8 border-red-500 max-w-md">
          <div className="text-7xl mb-6">⚠️</div>
          <h1 className="text-4xl font-bold text-red-800 mb-3">Config Error</h1>
          <p className="text-red-600 text-lg mb-6">Google Client ID is missing</p>
          <button onClick={() => window.location.reload()} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold hover:shadow-lg transition-all">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <LanguageProvider>
      <GoogleOAuthProvider clientId={clientId}>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <div className="min-h-screen bg-slate-50">
            {user && <Navbar user={user} setUser={setUser} />}
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                {/* Auth & Landing */}
                <Route path="/" element={user ? <Navigate to="/asha/dashboard" /> : <LandingPage />} />
                <Route path="/login" element={user ? <Navigate to="/asha/dashboard" /> : <Login setUser={setUser} />} />
                <Route path="/signup" element={user ? <Navigate to="/asha/dashboard" /> : <Signup setUser={setUser} />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* ASHA PORTAL (CORE) */}
                <Route path="/asha/dashboard" element={<ProtectedRoute isAuthenticated={!!user}><ASHADashboard /></ProtectedRoute>} />
                <Route path="/asha/plan" element={<ProtectedRoute isAuthenticated={!!user}><PatientPlan /></ProtectedRoute>} />
                <Route path="/asha/route" element={<ProtectedRoute isAuthenticated={!!user}><RouteMap /></ProtectedRoute>} />
                <Route path="/asha-voice-dashboard" element={<ProtectedRoute isAuthenticated={!!user}><ASHAVoiceDashboard /></ProtectedRoute>} />

                {/* MOTHER APP (CORE) */}
                <Route path="/mother/home" element={<ProtectedRoute isAuthenticated={!!user}><MotherHome /></ProtectedRoute>} />
                <Route path="/mother/nutrition" element={<ProtectedRoute isAuthenticated={!!user}><MotherNutrition /></ProtectedRoute>} />
                <Route path="/mother/analyze" element={<ProtectedRoute isAuthenticated={!!user}><MotherReportAnalyzer /></ProtectedRoute>} />
                <Route path="/mother-dashboard" element={<ProtectedRoute isAuthenticated={!!user}><MotherDashboard /></ProtectedRoute>} />

                {/* Support Layers */}
                <Route path="/dashboard" element={<ProtectedRoute isAuthenticated={!!user}><Dashboard /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute isAuthenticated={!!user}><UserProfile user={user} setUser={setUser} /></ProtectedRoute>} />
                <Route path="/hospitals" element={<ProtectedRoute isAuthenticated={!!user}><HospitalFinder /></ProtectedRoute>} />
                <Route path="/schemes" element={<ProtectedRoute isAuthenticated={!!user}><SchemeChecker /></ProtectedRoute>} />
                <Route path="/chatbot" element={<ProtectedRoute isAuthenticated={!!user}><Chatbot /></ProtectedRoute>} />
                <Route path="/medicine-checker" element={<ProtectedRoute isAuthenticated={!!user}><MedicineChecker /></ProtectedRoute>} />
                <Route path="/report-analyzer" element={<ProtectedRoute isAuthenticated={!!user}><ReportAnalyzer /></ProtectedRoute>} />
                <Route path="/asha-worker" element={<ProtectedRoute isAuthenticated={!!user}><ASHAWorker /></ProtectedRoute>} />
                
                {/* MOTHER PORTAL (CORE) */}
                <Route path="/mother/home" element={<ProtectedRoute isAuthenticated={!!user}><MotherHome user={user} /></ProtectedRoute>} />
                <Route path="/mother/analyze" element={<ProtectedRoute isAuthenticated={!!user}><MotherReportAnalyzer /></ProtectedRoute>} />
                <Route path="/mother/nutrition" element={<ProtectedRoute isAuthenticated={!!user}><MotherNutrition /></ProtectedRoute>} />

                {/* SUPPORT LAYER (OLD ROUTES) */}
                <Route path="/dashboard" element={<ProtectedRoute isAuthenticated={!!user}><Dashboard /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute isAuthenticated={!!user}><UserProfile user={user} setUser={setUser} /></ProtectedRoute>} />
                <Route path="/report-analyzer" element={<ProtectedRoute isAuthenticated={!!user}><ReportAnalyzer /></ProtectedRoute>} />
                <Route path="/hospitals" element={<ProtectedRoute isAuthenticated={!!user}><HospitalFinder /></ProtectedRoute>} />
                <Route path="/schemes" element={<ProtectedRoute isAuthenticated={!!user}><SchemeChecker /></ProtectedRoute>} />
                <Route path="/chatbot" element={<ProtectedRoute isAuthenticated={!!user}><Chatbot /></ProtectedRoute>} />
                <Route path="/medicine-checker" element={<ProtectedRoute isAuthenticated={!!user}><MedicineChecker /></ProtectedRoute>} />
                <Route path="/asha-worker" element={<ProtectedRoute isAuthenticated={!!user}><ASHAWorker /></ProtectedRoute>} />

                <Route path="*" element={<Navigate to={user ? "/asha/dashboard" : "/"} />} />
              </Routes>
            </Suspense>
          </div>
        </Router>
      </GoogleOAuthProvider>
    </LanguageProvider>
  );
}

export default App;

