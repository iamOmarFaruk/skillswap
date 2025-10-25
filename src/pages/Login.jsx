import { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSpring, animated } from '@react-spring/web';
import { FaGoogle } from 'react-icons/fa';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const redirectTo = from
    ? `${from.pathname}${from.search || ''}${from.hash || ''}`
    : '/';

  const formAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(50px)' },
    to: { opacity: 1, transform: 'translateY(0px)' }
  });

  const mapFirebaseLoginError = (error) => {
    const code = error?.code || '';
    switch (code) {
      case 'auth/invalid-email':
        return { email: 'Please enter a valid email address' };
      case 'auth/user-disabled':
        return { form: 'This account has been disabled. Contact support.' };
      case 'auth/user-not-found':
        return { email: 'No account found with this email' };
      case 'auth/wrong-password':
        return { password: 'Incorrect password' };
      case 'auth/invalid-credential':
        return { form: 'Invalid email or password' };
      case 'auth/too-many-requests':
        return { form: 'Too many attempts. Please try again later.' };
      case 'auth/network-request-failed':
        return { form: 'Network error. Check your connection and try again.' };
      default:
        return { form: 'Unable to log in. Please try again.' };
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      await login(email, password);
      toast.success('Logged in successfully');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrors((prev) => ({ ...prev, ...mapFirebaseLoginError(err) }));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setSubmitting(true);
      await loginWithGoogle();
      toast.success('Logged in with Google');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: 'Google sign-in failed. Please try again.' }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-8 md:py-12 px-4">
      <PageTitle title="Login" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        
        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">S</span>
            </div>
            <span className="text-2xl font-bold text-white">
              Skill<span className="text-emerald-500">Swap</span>
            </span>
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome Back!
          </h1>
          <p className="text-gray-400 text-xl mb-8">
            Log in to continue your learning journey.
          </p>
          
          <div className="space-y-4">
            {['Access to hundreds of local skills', 'Connect with expert instructors', 'Track your learning progress'].map((text, i) => (
              <div
                key={i}
                className="flex items-center gap-4"
                data-aos="fade-up"
                data-aos-delay={(i + 1) * 350}
                data-aos-duration={700}
              >
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-300">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Form */}
        <animated.div style={formAnimation} className="bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-700 w-full max-w-md mx-auto lg:ml-auto lg:mr-0 overflow-hidden">
          <h2 className="text-3xl font-bold text-white mb-6">Login to Your Account</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.form && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-red-300">
                {errors.form}
              </div>
            )}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors(prev => ({ ...prev, email: '' }));
                  }
                }}
                className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                  errors.email 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-slate-700 focus:border-emerald-500'
                }`}
                placeholder="your.email@example.com"
                required
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors(prev => ({ ...prev, password: '' }));
                    }
                  }}
                  className={`w-full px-4 pr-10 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                    errors.password 
                      ? 'border-red-500 focus:border-red-500' 
                      : 'border-slate-700 focus:border-emerald-500'
                  }`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-200"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <FiEyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <FiEye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-400">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded accent-emerald-500" />
                <span className="ml-2 text-gray-400 text-sm">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  const emailParam = email ? `?email=${encodeURIComponent(email)}` : '';
                  navigate(`/forgot-password${emailParam}`, { state: { email } });
                }}
                className="text-emerald-500 hover:text-emerald-400 text-sm transition cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold text-lg transition cursor-pointer"
            >
              {submitting ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-slate-800 text-gray-400">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4">
              <button
                aria-label="Login with Google"
                onClick={handleGoogle}
                disabled={submitting}
                className="w-full px-4 py-3 rounded-lg font-semibold text-base transition flex items-center justify-center gap-3 text-gray-300 hover:text-white hover:bg-slate-800 border border-slate-700 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                <FaGoogle className="w-5 h-5" aria-hidden="true" />
                <span>Login with Google</span>
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-gray-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-emerald-500 hover:text-emerald-400 font-semibold transition">
              Sign up
            </Link>
          </p>
        </animated.div>
      </div>
    </div>
  );
};

export default Login;
