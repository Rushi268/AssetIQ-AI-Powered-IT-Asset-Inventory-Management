// context/AuthContext.js
//
// This is the ONLY React Context in the app. It holds "who is logged in
// right now" and makes login/logout available to any component via the
// useAuth() hook, instead of passing props down through every level.

import { createContext, useContext, useState } from 'react';
import { loginUser as loginUserApi, registerUser as registerUserApi } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // On first load, check if we already have a saved login in localStorage
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const saveLogin = (data) => {
    // data comes back from the backend as { _id, name, email, role, department, token }
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
  };

  const login = async (email, password) => {
    const data = await loginUserApi({ email, password });
    saveLogin(data);
    return data;
  };

  const register = async (formData) => {
    const data = await registerUserApi(formData);
    saveLogin(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = { user, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook so components can just do: const { user, login } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}
