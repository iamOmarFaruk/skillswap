import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RedirectIfAuth = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // App shows a global loader while auth initializes

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  return children;
};

export default RedirectIfAuth;



