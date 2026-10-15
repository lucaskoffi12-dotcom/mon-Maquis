import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // null = not logged in. { role: 'admin' | 'waiter', name: string }
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    if (username === 'admin' && password === 'admin') {
      setUser({ role: 'admin', name: 'Gérant' });
      return true;
    } else if (username === 'serveur' && password === 'serveur') {
      setUser({ role: 'waiter', name: 'Serveur 1' });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
