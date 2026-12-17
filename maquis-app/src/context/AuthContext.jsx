import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('authUser');
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  });

  const login = async (username, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) return false;
      const loggedUser = await res.json();
      setUser(loggedUser);
      localStorage.setItem('authUser', JSON.stringify(loggedUser));
      return true;
    } catch (err) {
      console.warn('Erreur connexion serveur:', err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  const register = async (username, password, role = 'waiter') => {
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role }),
      });
      return res.ok;
    } catch (err) {
      console.warn('Erreur création compte:', err);
      return false;
    }
  };

  const value = { user, login, logout, register };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
