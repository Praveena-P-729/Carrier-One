import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('careerone_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('careerone_token'));
  const [loading, setLoading] = useState(true);

  // Validate and rehydrate session on initial mount
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('careerone_token');
      if (storedToken) {
        try {
          const res = await authService.getMe();
          if (res.user) {
            setUser(res.user);
            localStorage.setItem('careerone_user', JSON.stringify(res.user));
          }
        } catch (err) {
          console.warn('Session expired or invalid token:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const saveAuthSession = (access_token, user_data, refresh_token = null) => {
    setToken(access_token);
    setUser(user_data);
    localStorage.setItem('careerone_token', access_token);
    localStorage.setItem('careerone_user', JSON.stringify(user_data));
    if (refresh_token) {
      localStorage.setItem('careerone_refresh_token', refresh_token);
    }
  };

  // Student specific auth
  const studentLogin = async (credentials) => {
    const res = await authService.studentLogin(credentials);
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  const studentRegister = async (data) => {
    const res = await authService.studentRegister(data);
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  // Recruiter specific auth
  const recruiterLogin = async (credentials) => {
    const res = await authService.recruiterLogin(credentials);
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  const recruiterRegister = async (data) => {
    const res = await authService.recruiterRegister(data);
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  // Google OAuth for either portal
  const googleLogin = async ({ id_token, intended_portal }) => {
    const res = await authService.googleAuth({ id_token, intended_portal });
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  const googleOnboard = async (payload) => {
    const res = await authService.googleOnboard(payload);
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  const forgotPassword = async (email) => {
    return await authService.forgotPassword(email);
  };

  const resetPassword = async (payload) => {
    return await authService.resetPassword(payload);
  };

  // Fallback generic methods
  const login = async (email, password) => {
    const res = await authService.login({ email, password });
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  const register = async (userData) => {
    const res = await authService.register(userData);
    if (res.access_token) {
      saveAuthSession(res.access_token, res.user, res.refresh_token);
    }
    return res;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      // Ignore network errors on logout
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem('careerone_token');
      localStorage.removeItem('careerone_refresh_token');
      localStorage.removeItem('careerone_user');
    }
  };

  const refreshUser = async () => {
    try {
      const res = await authService.getMe();
      if (res.user) {
        setUser(res.user);
        localStorage.setItem('careerone_user', JSON.stringify(res.user));
      }
    } catch (err) {
      console.error('Failed to refresh user:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        role: user?.role,
        loading,
        studentLogin,
        studentRegister,
        recruiterLogin,
        recruiterRegister,
        googleLogin,
        googleOnboard,
        forgotPassword,
        resetPassword,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
