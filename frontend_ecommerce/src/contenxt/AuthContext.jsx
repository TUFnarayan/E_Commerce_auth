import { createContext, useContext, useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('auth_token'));
  const [loading, setLoading] = useState(true);

  // Attach token if present initially
  useEffect(() => {
    if (token) {
      axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchMe();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMe = async () => {
    try {
      const res = await axiosClient.get('/auth/me');
      setUser(res.data);
    } catch (e) {
      console.warn('Failed to fetch current user', e);
      // token might be invalid
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const payload = { email, password };
    const res = await axiosClient.post('/auth/login', payload);
    setToken(res.data.token);
    localStorage.setItem('auth_token', res.data.token);
    axiosClient.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setUser(res.data.user);
    return res.data.user;
  };

  const signup = async (email, password) => {
    const payload = { email, password };
    const res = await axiosClient.post('/auth/register', payload);
    setToken(res.data.token);
    localStorage.setItem('auth_token', res.data.token);
    axiosClient.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setUser(res.data.user);
    return res.data.user;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth_token');
    delete axiosClient.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
