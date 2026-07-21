import { useAuth } from './../features/authenticate/hooks/useAuth';
import { AuthContext } from './AuthContext';

export function AuthProvider({ children }) {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}