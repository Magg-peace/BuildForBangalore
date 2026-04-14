import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ChakraProvider, Box, Center, Spinner, Text, VStack } from '@chakra-ui/react';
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

// Loading Component
function LoadingSpinner() {
  return (
    <Center minH="100vh" bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
      <VStack spacing={4}>
        <Spinner
          thickness="4px"
          speed="0.65s"
          emptyColor="rgba(255,255,255,0.1)"
          color="white"
          size="xl"
        />
        <Text color="white" fontSize="lg" fontWeight="semibold">
          Loading MediNest...
        </Text>
      </VStack>
    </Center>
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
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 font-semibold">Loading MediNest...</p>
        </div>
      </div>
    );
  }

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  
  if (!clientId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg">
          <div className="text-5xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-red-800 mb-2">Configuration Error</h1>
          <p className="text-red-600 mb-4">Google Client ID is missing</p>
          <code className="block bg-gray-100 p-2 rounded text-sm text-gray-800 mb-4">
            VITE_GOOGLE_CLIENT_ID not set
          </code>
          <p className="text-gray-600 text-sm">Check your .env file</p>
        </div>
      </div>
    );
  }

  return (
    <ChakraProvider>
      <GoogleOAuthProvider clientId={clientId}>
        <Router>
          <Box minH="100vh" bg="linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)">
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
          </Box>
        </Router>
      </GoogleOAuthProvider>
    </ChakraProvider>
  );
}

export default App;
