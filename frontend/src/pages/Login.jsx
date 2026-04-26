import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import GoogleLoginButton from '../components/GoogleLoginButton';
import { useLanguage } from '../i18n/LanguageContext';

export default function Login({ setUser }) {
  const { t, language, changeLanguage } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/login`, {
        email,
        password
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        if (rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
        
        if (setUser) setUser(response.data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || t('loginFailed'));
    }
    setLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError('');
      
      if (!credentialResponse.credential) {
        setError(t('googleAuthFailed'));
        setLoading(false);
        return;
      }

      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/google-login`, {
        token: credentialResponse.credential
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        if (setUser) setUser(response.data.user);
        navigate('/dashboard');
      } else {
        setError(response.data.message || t('loginFailed'));
      }
    } catch (err) {
      console.error('Google login error:', err);
      setError(t('googleLocalhostError'));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-5 rounded-full filter blur-3xl float"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-white opacity-5 rounded-full filter blur-3xl float-slower"></div>
      <div className="absolute top-1/2 right-1/4 w-28 h-28 bg-indigo-300 opacity-5 rounded-full filter blur-3xl float-faster"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Card with animations */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 animate-slide-up hover:shadow-2xl transition-all duration-300">
          {/* Language Toggle */}
          <div className="absolute top-6 right-6">
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="px-3 py-1.5 text-sm text-gray-700 font-semibold rounded-lg border border-gray-200 hover:border-blue-300 transition-all cursor-pointer"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
          </div>
          
          {/* Animated Logo */}
          <div className="flex justify-center mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl opacity-20 filter blur-xl animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg float">
              ⚕️
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              MediNest
            </h1>
            <p className="text-gray-600 font-medium">{t('maternalHealthCare')}</p>
            <div className="flex justify-center gap-1 mt-3">
              <span className="text-xl animate-bounce" style={{ animationDelay: '0s' }}>🏥</span>
              <span className="text-xl animate-bounce" style={{ animationDelay: '0.2s' }}>💊</span>
              <span className="text-xl animate-bounce" style={{ animationDelay: '0.4s' }}>👶</span>
            </div>
          </div>

          {/* Error Alert with animation */}
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl mb-6 animate-shake flex gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="font-semibold text-sm">{t('authenticationError')}</p>
                <p className="text-xs mt-1">{error}</p>
              </div>
            </div>
          )}

          {/* Form with smooth interactions */}
          <form onSubmit={handleSubmit} className="space-y-5 mb-6">
            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <span>📧</span>
                <span>{t('emailAddress')}</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                required
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <span>🔐</span>
                <span>{t('password')}</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl hover:scale-110 transition-transform"
                >
                  {showPassword ? '👁️' : '🙈'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded accent-blue-600 cursor-pointer"
                />
                <span className="text-sm text-gray-700 group-hover:text-gray-900">{t('rememberMe')}</span>
              </label>
              <a 
                href="/forgot-password" 
                className="text-sm text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors"
              >
                {t('forgotPassword')}
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all flex items-center justify-center gap-2 group"
            >
              <span>{loading ? '⏳' : '✓'}</span>
              <span>{loading ? t('signingIn') : t('signInSecurely')}</span>
            </button>
          </form>

          {/* Premium Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            <span className="px-3 text-gray-600 text-sm font-semibold">{t('or')}</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          </div>

          {/* Google Sign In */}
          <GoogleLoginButton
            onSuccess={handleGoogleSuccess}
            onError={() => setError(t('googleLocalhostError'))} 
          />

          {/* Sign Up Link with hover effect */}
          <div className="mt-8 text-center">
            <p className="text-gray-700 text-sm">
              {t('dontHaveAccount')}{' '}
              <a 
                href="/signup" 
                className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors"
              >
                {t('signUpHere')}
              </a>
            </p>
          </div>

          {/* Security Badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-gray-500 text-[10px] font-bold uppercase tracking-wider">
            <span>🔒</span>
            <p>{t('yourDataSecure')}</p>
          </div>

          {/* Footer */}
          <p className="text-center text-gray-400 text-[10px] mt-4 leading-tight">
            {t('termsPrivacy')}
          </p>
        </div>

        {/* Trust indicators below card */}
        <div className="mt-8 flex justify-center gap-6 text-center">
          <div className="text-center group">
            <div className="text-2xl mb-1 group-hover:scale-125 transition-transform">🏛️</div>
            <p className="text-[10px] font-black text-white/80 uppercase tracking-widest">{t('governmentApproved')}</p>
          </div>
          <div className="text-center group">
            <div className="text-2xl mb-1 group-hover:scale-125 transition-transform">🛡️</div>
            <p className="text-[10px] font-black text-white/80 uppercase tracking-widest">{t('fullySecure')}</p>
          </div>
          <div className="text-center group">
            <div className="text-2xl mb-1 group-hover:scale-125 transition-transform">✅</div>
            <p className="text-[10px] font-black text-white/80 uppercase tracking-widest">{t('trustedBy')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
