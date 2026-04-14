import React, { useCallback, useState, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';

export default function GoogleLoginButton({ onSuccess, onError }) {
  const [googleAvailable, setGoogleAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if Google library is available
    const checkGoogleAvailable = () => {
      try {
        if (window.google && window.google.accounts && window.google.accounts.id) {
          setGoogleAvailable(true);
          setIsLoading(false);
        } else {
          // Wait a bit for Google to load
          setTimeout(() => {
            setGoogleAvailable(false);
            setIsLoading(false);
          }, 1000);
        }
      } catch (err) {
        setGoogleAvailable(false);
        setIsLoading(false);
      }
    };

    checkGoogleAvailable();
  }, []);

  const handleSuccess = useCallback((credentialResponse) => {
    try {
      if (credentialResponse && credentialResponse.credential) {
        console.log('✅ Google login successful');
        if (onSuccess) {
          onSuccess(credentialResponse);
        }
      } else {
        console.warn('⚠️ No credential in response');
        if (onError) {
          onError('No credential received');
        }
      }
    } catch (err) {
      console.error('❌ Error processing Google auth:', err);
      if (onError) {
        onError(err);
      }
    }
  }, [onSuccess, onError]);

  const handleError = useCallback((error) => {
    console.error('❌ Google login error:', error);
    if (onError) {
      onError(error);
    }
  }, [onError]);

  if (isLoading) {
    return null;
  }

  if (!googleAvailable) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded text-center text-sm text-yellow-800">
        <p className="font-semibold mb-1">⚠️ Google Login Not Available</p>
        <p className="text-xs">Google OAuth is not configured for localhost. Please check console for details.</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center w-full">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        theme="outline"
        size="large"
        width="300"
        text="signin_with"
        logo_alignment="center"
      />
    </div>
  );
}
