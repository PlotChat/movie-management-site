/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react';

export const AuthContext = createContext({
  user: null,
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    fullName: 'Test User',
    email: 'user@example.com',
    role: 'CUSTOMER', // Default role for showcase
  });

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
