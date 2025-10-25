import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RedirectIfAuth = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null; // App shows a global loader while auth initializes

  if (user) {
    const from = location.state?.from;
    const to = from
      ? `${from.pathname}${from.search || ''}${from.hash || ''}`
      : '/';
    return <Navigate to={to} replace />;
  }

  return children;
};

export default RedirectIfAuth;



