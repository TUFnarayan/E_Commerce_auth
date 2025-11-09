import { Navigate } from 'react-router-dom';
import { useAuth } from '../contenxt/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null; // or a spinner
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
