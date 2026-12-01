import React, { useEffect, useRef, useState } from 'react';

/**
 * GoogleSignInButton
 *
 * Renders the official Google Identity Services Sign-In button.
 * When the user clicks it, the native Google account picker popup
 * appears (showing their real Google accounts), they grant permissions,
 * and Google returns a verified ID token that is sent to CareerOne's backend.
 *
 * Requirements:
 *   - VITE_GOOGLE_CLIENT_ID must be set in frontend/.env
 *   - The Google GIS script must be loaded in index.html:
 *     <script src="https://accounts.google.com/gsi/client" async defer></script>
 */
const getActiveGoogleClientId = () => {
  if (typeof window === 'undefined') return '';
  return (
    localStorage.getItem('CAREERONE_GOOGLE_CLIENT_ID') ||
    import.meta.env.VITE_GOOGLE_CLIENT_ID ||
    ''
  );
};

export function GoogleSignInButton({
  portalType = 'student',  // 'student' | 'recruiter'
  onSuccess,               // async (googleAuthData) => void  — called with { id_token, intended_portal }
  onError,                 // (message) => void
  text = 'continue_with',  // 'signin_with' | 'signup_with' | 'continue_with'
  shape = 'rectangular',   // 'rectangular' gives official ~8px rounded corners
  size = 'large',          // 'small' | 'medium' | 'large'
  theme = 'outline',       // 'outline' | 'filled_blue' | 'filled_black'
  width = 380,
  disabled = false,
  onFallbackClick,         // Optional callback if simulated auth is triggered
}) {
  const buttonRef = useRef(null);
  const [gisReady, setGisReady] = useState(false);
  const [configError, setConfigError] = useState('');
  const [loading, setLoading] = useState(false);
  const googleClientId = getActiveGoogleClientId();

  // ── Validate Client ID on mount ──────────────────────────────────────────
  useEffect(() => {
    if (!googleClientId || googleClientId.trim() === '') {
      setConfigError('MISSING_CLIENT_ID');
      return;
    }
    if (!googleClientId.endsWith('.apps.googleusercontent.com')) {
      setConfigError('INVALID_CLIENT_ID');
      return;
    }
    setConfigError('');
  }, [googleClientId]);

  // ── Wait for GIS SDK to load, then initialize ────────────────────────────
  useEffect(() => {
    if (configError || !buttonRef.current || !googleClientId) return;

    const initGIS = () => {
      if (!window.google?.accounts?.id) return;

      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: handleCredentialResponse,
        auto_select: false,
        cancel_on_tap_outside: true,
        ux_mode: 'popup',                   // Shows the Google account chooser popup
      });

      // Render the official Google button
      window.google.accounts.id.renderButton(buttonRef.current, {
        type: 'standard',
        theme,
        size,
        shape,
        text,
        width: Math.min(width, 400),
        logo_alignment: 'left',
      });

      setGisReady(true);
    };

    // If GIS is already loaded, init immediately; otherwise poll
    if (window.google?.accounts?.id) {
      initGIS();
    } else {
      const interval = setInterval(() => {
        if (window.google?.accounts?.id) {
          clearInterval(interval);
          initGIS();
        }
      }, 150);
      return () => clearInterval(interval);
    }
  }, [configError, theme, size, shape, text, width]);

  // ── Handle Google's credential callback ─────────────────────────────────
  const handleCredentialResponse = async (response) => {
    if (!response?.credential) {
      onError?.('Google authentication was cancelled or failed. Please try again.');
      return;
    }

    setLoading(true);
    try {
      await onSuccess({
        id_token: response.credential,       // Real JWT ID token from Google
        intended_portal: portalType,
      });
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        err?.message ||
        'Google sign-in failed. Please try again.';
      onError?.(msg);
    } finally {
      setLoading(false);
    }
  };

  // ── Handle Firebase Google Sign-In Popup ────────────────────────────────
  const handleFirebaseSignIn = async () => {
    if (!window.careeroneFirebase?.signInWithGooglePopup) {
      onFallbackClick?.();
      return;
    }

    setLoading(true);
    try {
      const { user, idToken } = await window.careeroneFirebase.signInWithGooglePopup();
      await onSuccess({
        id_token: idToken,
        intended_portal: portalType,
        email: user?.email,
        name: user?.displayName,
      });
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        onError?.('Google sign-in popup was closed before completing.');
      } else if (code === 'auth/unauthorized-domain') {
        onError?.(
          `Firebase domain not authorized (${window.location.hostname}). Add "${window.location.hostname}" under Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else {
        const msg =
          err?.response?.data?.detail ||
          err?.message ||
          'Firebase Google sign-in failed. Please try again.';
        onError?.(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Render: Loading spinner while signing in ─────────────────────────────
  if (loading) {
    return (
      <div className="w-full h-[42px] min-h-[42px] rounded-[8px] border border-[#E7E5DF] bg-white flex items-center justify-center gap-2 text-[#737B83] text-sm">
        <div className="w-4 h-4 border-2 border-[#E7E5DF] border-t-[#39796F] rounded-full animate-spin" />
        <span className="font-semibold text-xs text-[#252B32]">Verifying with Google...</span>
      </div>
    );
  }

  // ── Render: Handcrafted Official Google Sign-In Button (Firebase Auth) ───
  if (!googleClientId || configError) {
    return (
      <button
        id="google-login-btn"
        data-react-managed="true"
        type="button"
        onClick={handleFirebaseSignIn}
        disabled={disabled}
        className="w-full h-[42px] min-h-[42px] flex items-center justify-center gap-3 px-5 bg-white hover:bg-[#F7F6F2] active:bg-[#E7E5DF] text-[#252B32] text-sm font-semibold border border-[#E7E5DF] hover:border-[#D0CFC9] rounded-[8px] shadow-[0_1px_2px_rgba(36,52,71,0.02)] transition-colors duration-150 cursor-pointer disabled:opacity-50"
      >
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        <span>Continue with Google</span>
      </button>
    );
  }

  // ── Render: Official Google Sign-In Button ───────────────────────────────
  return (
    <div className="w-full flex justify-center">
      {/* The official rendered Google button goes here */}
      <div
        ref={buttonRef}
        className={`transition-opacity duration-200 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
        style={{ minHeight: '42px', minWidth: '240px' }}
      />
      {/* Skeleton while GIS loads */}
      {!gisReady && (
        <div className="w-full max-w-xs h-[42px] rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] animate-pulse" />
      )}
    </div>
  );
}

export default GoogleSignInButton;
