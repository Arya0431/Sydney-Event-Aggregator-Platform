import { createContext, useCallback, useMemo, useState } from 'react';
import api from '../api/axios';

export const AuthContext = createContext(null);

const parseUser = (rawUser) => {
  try {
    return rawUser ? JSON.parse(rawUser) : null;
  } catch (error) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(parseUser(localStorage.getItem('user')));

  const loginWithGoogle = useCallback(async (credential) => {
    if (!credential) {
      throw new Error('Google credential is required');
    }

    const response = await api.post('/auth/google', { credential });
    const responseToken = response.data.token;
    const responseUser = response.data.user;

    setToken(responseToken);
    setUser(responseUser);

    localStorage.setItem('token', responseToken);
    localStorage.setItem('user', JSON.stringify(responseUser));
  }, []);

  const logout = useCallback(() => {
    setToken('');
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      loginWithGoogle,
      logout
    }),
    [token, user, loginWithGoogle, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
