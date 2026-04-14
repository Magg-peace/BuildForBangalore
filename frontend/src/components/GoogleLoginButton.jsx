import React, { useCallback, useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';

export default function GoogleLoginButton({ onSuccess, onError }) {
  const [showError, setShowError] = useState(false);

  const handleSuccess = useCallback((credentialResponse) => {
    try {
      if (credentialResponse && credentialResponse.credential) {
        console.log('✅ Google login successful');
        setShowError(false);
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
    setShowError(true);
    if (onError) {
      onError(error);
    }
  }, [onError]);

  // Note: Google OAuth might show CORS errors on localhost
  // This is normal during development. For production, configure
  // your domain in Google Cloud Console -> OAuth 2.0 Credentials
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
      {showError && (
        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
          💡 Google login has CORS restrictions on localhost. Use email/password login instead.
        </div>
      )}
    </div>
  );
}
