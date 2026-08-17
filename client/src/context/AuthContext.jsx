import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('learniee_token'));
  const [isLoading, setIsLoading] = useState(true);

  // Validate session on app initialization
  useEffect(() => {
    async function initAuth() {
      const storedToken = localStorage.getItem('learniee_token');
      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const data = await authService.getMe();
        if (data.success && data.user) {
          setUser(data.user);
          setToken(storedToken);
          localStorage.setItem('learniee_user', JSON.stringify(data.user));
        } else {
          // Token invalid
          localStorage.removeItem('learniee_token');
          localStorage.removeItem('learniee_user');
          setUser(null);
          setToken(null);
        }
      } catch (err) {
        console.error('Session initialization failed:', err);
        localStorage.removeItem('learniee_token');
        localStorage.removeItem('learniee_user');
        setUser(null);
        setToken(null);
      } finally {
        setIsLoading(false);
      }
    }

    initAuth();
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await authService.login({ email, password });
    if (data.success && data.token) {
      localStorage.setItem('learniee_token', data.token);
      localStorage.setItem('learniee_user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    }
    return data;
  }, []);

  const signup = useCallback(async (name, email, password, confirmPassword) => {
    const data = await authService.signup({ name, email, password, confirmPassword });
    if (data.success && data.token) {
      localStorage.setItem('learniee_token', data.token);
      localStorage.setItem('learniee_user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    }
    return data;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    localStorage.removeItem('learniee_token');
    localStorage.removeItem('learniee_user');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!token && !!user,
        login,
        signup,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
