import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthRequiredModal from '../components/AuthRequiredModal';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      setOpen(true);
    }
  }, [user, loading]);

  if (loading) return null; // Global loader is handled in App

  if (!user) {
    return (
      <AuthRequiredModal
        isOpen={open}
        onClose={() => navigate('/', { replace: true })}
        title="Login to continue"
        message={
          'You\'re almost there! Please log in or sign up to view and book this skill. After logging in, you\'ll be brought right back here.'
        }
        // The modal buttons already carry state.from via useLocation
        // because AuthRequiredModal uses current location for the state
      />
    );
  }

  return children;
};

export default ProtectedRoute;


