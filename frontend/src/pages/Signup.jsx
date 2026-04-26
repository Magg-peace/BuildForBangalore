import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import GoogleLoginButton from '../components/GoogleLoginButton';
import { useLanguage } from '../i18n/LanguageContext';

export default function Signup({ setUser }) {
  const { t, language, changeLanguage } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'mother',
    phone: '',
    agreeToTerms: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);

  const calculatePasswordStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++;
    if (/\d/.test(pwd)) strength++;
    if (/[@$!%*?&]/.test(pwd)) strength++;
    return strength;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError(t('passwordsDoNotMatch'));
      return;
    }

    if (!formData.agreeToTerms) {
      setError(t('agreeToTerms'));
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/signup`, {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        userType: formData.userType,
        phone: formData.phone
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        if (setUser) setUser(response.data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || t('signupFailed'));
    }
    setLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/google-signup`, {
        token: credentialResponse.credential,
        userType: formData.userType
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        if (setUser) setUser(response.data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(t('googleAuthFailed'));
    }
    setLoading(false);
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength === 0) return 'bg-gray-300';
    if (passwordStrength === 1) return 'bg-red-500';
    if (passwordStrength === 2) return 'bg-yellow-500';
    if (passwordStrength === 3) return 'bg-blue-500';
    return 'bg-green-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-white opacity-5 rounded-full filter blur-3xl float"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-white opacity-5 rounded-full filter blur-3xl float-slow"></div>
        <div className="absolute top-1/2 -left-20 w-64 h-64 bg-teal-300 opacity-3 filter blur-3xl float-slower"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Card with animations */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 animate-slide-up hover:shadow-2xl transition-all duration-300">
          {/* Language Toggle */}
          <div className="absolute top-6 right-6">
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="px-3 py-1.5 text-sm text-gray-700 font-semibold rounded-lg border border-gray-200 hover:border-green-300 transition-all cursor-pointer"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
          </div>
          
          {/* Animated Logo */}
          <div className="flex justify-center mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl opacity-20 filter blur-xl animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-green-600 to-teal-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg float">
              ⚕️
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent mb-2">
              {t('joinMediNest')}
            </h1>
            <p className="text-gray-600 font-medium">{t('createHealthcareAccount')}</p>
            <div className="flex justify-center gap-1 mt-3">
              <span className="text-xl animate-bounce" style={{ animationDelay: '0s' }}>💚</span>
              <span className="text-xl animate-bounce" style={{ animationDelay: '0.2s' }}>👶</span>
              <span className="text-xl animate-bounce" style={{ animationDelay: '0.4s' }}>✨</span>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl mb-6 animate-shake flex gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="font-semibold text-sm">{t('signupError')}</p>
                <p className="text-xs mt-1">{error}</p>
              </div>
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-5 mb-6">
            {/* Name */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <span>👤</span>
                <span>{t('fullName')}</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                required
              />
            </div>

            {/* Email */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <span>📧</span>
                <span>{t('emailAddress')}</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                required
              />
            </div>

            {/* User Type */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <span>🏷️</span>
                <span>{t('iAm')}</span>
              </label>
              <select
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-bold text-gray-700"
              >
                <option value="mother">👩‍🤰 {t('expectingMother')}</option>
                <option value="parent">👨‍👩‍👧 {t('parentGuardian')}</option>
                <option value="healthworker">👩‍⚕️ {t('healthWorker')}</option>
                <option value="doctor">👨‍⚕️ {t('doctorProvider')}</option>
              </select>
            </div>

            {/* Phone */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <span>📱</span>
                <span>{t('phoneOptional')}</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
              />
            </div>

            {/* Password */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <span>🔐</span>
                <span>{t('password')}</span>
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                required
              />
              {formData.password && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-700">{t('passwordStrength')}</span>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded text-white ${getPasswordStrengthColor()}`}>
                      {[t('weak'), t('fair'), t('good'), t('strong')][Math.min(passwordStrength, 3)]}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getPasswordStrengthColor()} transition-all duration-500`}
                      style={{ width: `${(passwordStrength / 4) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-800 mb-2">{t('confirmPassword')}</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                required
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-green-600 rounded accent-green-600 cursor-pointer"
                required
              />
              <span className="text-xs text-gray-600 leading-relaxed font-medium">
                {t('agreeTermsCheckbox')}
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-200 hover:shadow-green-300 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <span>{loading ? '⏳' : '✨'}</span>
              <span>{loading ? t('creatingAccount') : t('createAccount')}</span>
            </button>
          </form>

          {/* Premium Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            <span className="px-3 text-gray-600 text-sm font-semibold">{t('or')}</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          </div>

          {/* Google Sign Up */}
          <GoogleLoginButton
            onSuccess={handleGoogleSuccess}
            onError={() => setError(t('googleLocalhostError'))}
          />

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-700 text-sm">
              {t('alreadyHaveAccount')}{' '}
              <a href="/login" className="text-green-600 font-bold hover:text-green-700 hover:underline transition-colors">
                {t('signInHere')}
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
            <div className="text-2xl mb-1 group-hover:scale-125 transition-transform">💚</div>
            <p className="text-[10px] font-black text-white/80 uppercase tracking-widest">{t('safe100')}</p>
          </div>
          <div className="text-center group">
            <div className="text-2xl mb-1 group-hover:scale-125 transition-transform">⚡</div>
            <p className="text-[10px] font-black text-white/80 uppercase tracking-widest">{t('instantSetup')}</p>
          </div>
          <div className="text-center group">
            <div className="text-2xl mb-1 group-hover:scale-125 transition-transform">✅</div>
            <p className="text-[10px] font-black text-white/80 uppercase tracking-widest">{t('verified')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
