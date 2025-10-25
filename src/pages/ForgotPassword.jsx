import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const getEmailFromQuery = (search) => {
  const params = new URLSearchParams(search || '');
  return params.get('email') || '';
};

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const ForgotPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sendPasswordReset } = useAuth();

  const emailFromState = location.state?.email || '';
  const emailFromQuery = useMemo(() => getEmailFromQuery(location.search), [location.search]);

  const [email, setEmail] = useState(emailFromState || emailFromQuery || '');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // If navigation state/query changes (rare), keep email in sync when input is empty
    if (!email && (emailFromState || emailFromQuery)) {
      setEmail(emailFromState || emailFromQuery);
    }
  }, [email, emailFromState, emailFromQuery]);

  const mapFirebaseResetError = (error) => {
    const code = error?.code || '';
    switch (code) {
      case 'auth/missing-email':
      case 'auth/invalid-email':
        return { email: 'Please enter a valid email address' };
      case 'auth/user-not-found':
        return { email: 'No account found with this email' };
      case 'auth/network-request-failed':
        return { form: 'Network error. Try again.' };
      default:
        return { form: 'Unable to send reset email. Please try again.' };
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      setSubmitting(true);
      await sendPasswordReset(email.trim());
      toast.success('Password reset email sent');
      window.location.href = 'https://mail.google.com/';
    } catch (err) {
      setErrors((prev) => ({ ...prev, ...mapFirebaseResetError(err) }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-8 md:py-12 px-4">
      <PageTitle title="Forgot Password" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        {/* Left Side (brand/description) */}
        <div className="hidden lg:flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">S</span>
            </div>
            <span className="text-2xl font-bold text-white">
              Skill<span className="text-emerald-500">Swap</span>
            </span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">Reset your password</h1>
          <p className="text-gray-400 text-xl mb-8">
            Enter the email address associated with your account. After clicking reset, you will be redirected to Gmail to check for instructions.
          </p>
        </div>

        {/* Right Side - Form */}
        <div className="bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-700 w-full max-w-md mx-auto lg:ml-auto lg:mr-0">
          <h2 className="text-3xl font-bold text-white mb-6">Forgot Password</h2>
          <form onSubmit={handleReset} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2 font-medium">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                  errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-emerald-500'
                }`}
                placeholder="your.email@example.com"
                required
              />
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold text-lg transition cursor-pointer"
            >
              {submitting ? 'Sending...' : 'Reset Password'}
            </button>
          </form>

          <p className="mt-8 text-center text-gray-400">
            Remembered your password?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-emerald-500 hover:text-emerald-400 font-semibold transition"
            >
              Go back to Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;


