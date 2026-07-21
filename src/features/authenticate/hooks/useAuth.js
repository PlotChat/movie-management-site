import { useState, useCallback, useEffect } from 'react';
import axios from 'axios';

export const useAuth = () => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('auth_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('auth_user');
    }
  }, [user]);

  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      // Query json-server for user match
      const response = await axios.get(`http://localhost:3000/users?username=${username}&password=${password}`);
      const foundUser = response.data[0];
      
      if (foundUser) {
        // Strip password before saving to state
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        return { success: true };
      } else {
        setError('Invalid username or password');
        return { success: false, message: 'Invalid username or password' };
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Cannot connect to server. Did you start the database?');
      return { success: false, message: 'Cannot connect to server.' };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return { user, login, logout, loading, error };
};
