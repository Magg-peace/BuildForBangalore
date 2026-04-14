import React, { useCallback } from 'react';
import { GoogleLogin } from '@react-oauth/google';

export default function GoogleLoginButton({ onSuccess, onError }) {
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
