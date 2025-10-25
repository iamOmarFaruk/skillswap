import { useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'animate.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SkillDetails from './pages/SkillDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import ForgotPassword from './pages/ForgotPassword';
import { DataProvider } from './context/DataContext';
import { useAuth } from './context/AuthContext';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './routes/ProtectedRoute';
import RequireAuth from './routes/RequireAuth';
import RedirectIfAuth from './routes/RedirectIfAuth';

function App() {
  const { loading } = useAuth();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  // Show global loader while checking authentication status
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader size={88} />
          <p className="text-gray-400 mt-6 text-lg">Loading SkillSwap...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <DataProvider>
        <div className="min-h-screen bg-slate-900 text-white">
          <Navbar />
          <ScrollToTop />
          
          <main className="pt-20">
            <Suspense fallback={<div className="py-24"><Loader size={88} /></div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/skill/:id"
                  element={
                    <ProtectedRoute>
                      <SkillDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/forgot-password"
                  element={<ForgotPassword />}
                />
                <Route
                  path="/login"
                  element={
                    <RedirectIfAuth>
                      <Login />
                    </RedirectIfAuth>
                  }
                />
                <Route
                  path="/register"
                  element={
                    <RedirectIfAuth>
                      <Register />
                    </RedirectIfAuth>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <RequireAuth>
                      <Profile />
                    </RequireAuth>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
          
          <Toaster 
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1e293b',
                color: '#fff',
                border: '1px solid #10b981',
              },
            }}
          />
        </div>
      </DataProvider>
    </Router>
  );
}

export default App;
