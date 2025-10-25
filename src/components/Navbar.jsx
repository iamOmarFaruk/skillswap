import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  const openLogoutConfirm = () => setShowLogoutConfirm(true);
  const closeLogoutConfirm = () => setShowLogoutConfirm(false);
  
  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    closeLogoutConfirm();
    toast.success('Logged out successfully');
  };

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        // Always show navbar at the top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);

    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  // Close logout modal on ESC key
  useEffect(() => {
    if (!showLogoutConfirm) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLogoutConfirm();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLogoutConfirm]);

  return (
    <>
    <nav 
      className={`bg-slate-900 border-b border-slate-800 fixed top-0 left-0 right-0 z-50 shadow-lg py-2 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="relative z-50 flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center origin-center transform-gpu group-hover:bg-emerald-600 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-105">
              <span className="text-white font-bold text-xl origin-center transform-gpu transition-transform duration-500 ease-out group-hover:-rotate-12">S</span>
            </div>
            <span className="text-xl font-bold text-white">
              Skill<span className="text-emerald-500">Swap</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <Link
              to="/"
              className={`font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                location.pathname === '/'
                  ? 'text-emerald-500 bg-emerald-500/10'
                  : 'text-gray-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Home
            </Link>
            {!isLoggedIn && (
              <>
                <Link
                  to="/login"
                  className={`font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    location.pathname === '/login'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={`font-semibold transition-all duration-300 px-4 py-2 rounded-lg shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    location.pathname === '/register'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-500 text-white hover:bg-emerald-600'
                  }`}
                >
                  Sign Up
                </Link>
              </>
            )}
            {isLoggedIn && (
              <>
                <Link
                  to="/profile"
                  className={`font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    location.pathname === '/profile'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  My Profile
                </Link>
                {/* Avatar with DaisyUI tooltip showing display name */}
                <Link
                  to="/profile"
                  className="tooltip tooltip-bottom"
                  data-tip={user?.displayName || 'Profile'}
                  aria-label={user?.displayName || 'Profile'}
                >
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user?.displayName || 'User avatar'}
                      className="w-9 h-9 rounded-full ring-2 ring-emerald-500/30 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-semibold">
                      {(user?.displayName?.[0] || 'U').toUpperCase()}
                    </div>
                  )}
                </Link>
                <button
                  onClick={openLogoutConfirm}
                  className="font-semibold transition-all duration-300 px-4 py-2 rounded-lg shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 bg-emerald-500 text-white hover:bg-emerald-600 cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label="Open Menu"
            className="md:hidden text-gray-300 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-all duration-300"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 z-40 border-t border-slate-800 bg-slate-900 overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? 'opacity-100 translate-y-0 max-h-[80vh]' : 'opacity-0 -translate-y-2 max-h-0 pointer-events-none'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-3 flex flex-col gap-3">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                location.pathname === '/'
                  ? 'text-emerald-500 bg-emerald-500/10'
                  : 'text-gray-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Home
            </Link>
            {!isLoggedIn && (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    location.pathname === '/login'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    location.pathname === '/register'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Sign Up
                </Link>
              </>
            )}
            {isLoggedIn && (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    location.pathname === '/profile'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  My Profile
                </Link>
                <button
                  onClick={openLogoutConfirm}
                  className="text-left block font-medium px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-slate-800 transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}
        </div>
      </div>
    </nav>
    {showLogoutConfirm && (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
        onClick={closeLogoutConfirm}
        aria-modal="true"
        role="dialog"
      >
        <div
          className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl w-full max-w-md mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-5">
            <h3 className="text-white text-lg font-semibold">Confirm Logout</h3>
            <p className="text-gray-300 mt-2">Are you sure you want to log out?</p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={closeLogoutConfirm}
                className="px-4 py-2 rounded-lg bg-slate-800 text-gray-200 hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default Navbar;
