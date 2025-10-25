import { Link, useLocation } from 'react-router-dom';

const AuthRequiredModal = ({ isOpen, onClose, title = 'Login required', message }) => {
  const location = useLocation();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-8 w-[92%] max-w-lg mx-auto shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>

        <p className="text-gray-300 leading-relaxed mb-6">
          {message || 'Please log in or create an account to continue to this page and complete your booking.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/login"
            state={{ from: location }}
            className="text-center bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            state={{ from: location }}
            className="text-center bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-semibold transition border border-slate-600"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthRequiredModal;


