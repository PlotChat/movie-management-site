import { useContext } from 'react';
import { Navigate } from 'react-router';
import { AuthContext } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();

  if (!user) {
    addToast('Please login to access this page', 'warning');
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    addToast('You do not have permission to view this page', 'error');
    return <Navigate to="/" replace />;
  }

  return children;
};
