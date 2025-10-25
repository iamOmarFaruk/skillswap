import { useEffect, useState } from 'react';
import PageTitle from '../components/PageTitle';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const { user, updateUserProfile, deleteAccount } = useAuth();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    photoURL: '',
    joinDate: ''
  });

  useEffect(() => {
    if (user) {
      const date = new Date(user.metadata?.creationTime || Date.now());
      const joinDate = date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
      setUserData((prev) => ({
        ...prev,
        name: user.displayName || 'User',
        email: user.email || '',
        photoURL: user.photoURL || 'https://i.pravatar.cc/300?img=68',
        joinDate,
      }));
    }
  }, [user]);

  const sanitizeName = (value) => value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  const isValidHttpUrl = (value) => {
    try {
      const u = new URL(value);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch (_) {
      return false;
    }
  };

  const validate = () => {
    const newErrors = {};
    const trimmedName = sanitizeName(userData.name || '');
    const trimmedUrl = (userData.photoURL || '').trim();

    if (!trimmedName) {
      newErrors.name = 'Full name is required';
    }

    if (!trimmedUrl) {
      newErrors.photoURL = 'Profile image URL is required';
    } else if (!isValidHttpUrl(trimmedUrl)) {
      newErrors.photoURL = 'Please enter a valid image URL (http or https)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = async () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    if (!validate()) return;

    try {
      setSaving(true);
      const displayName = sanitizeName(userData.name || '');
      const photoURL = (userData.photoURL || '').trim();
      await updateUserProfile({ displayName, photoURL });
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch (err) {
      toast.error(err?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    { label: 'Completed Sessions', value: 15 },
    { label: 'Upcoming Sessions', value: 3 },
    { label: 'Total Skills', value: 5 }
  ];

  const skillsLearning = ['Photography', 'Italian Cuisine', 'Yoga'];
  const skillsTeaching = ['Guitar', 'Web Development'];

  const recentActivity = [
    { title: 'Completed Photography Session', time: '2 days ago', color: 'emerald' },
    { title: 'Booked Italian Cuisine Class', time: '5 days ago', color: 'blue' },
    { title: 'Received 5-star Review', time: '1 week ago', color: 'yellow' }
  ];

  return (
    <div className="min-h-screen bg-slate-900 py-8 md:py-12">
      <PageTitle title="Profile" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Profile Header */}
        <div className="bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-700 mb-8" data-aos="fade-up">
          <div className="flex flex-col md:flex-row items-start gap-8">
            
            <div className="relative">
              <img 
                src={userData.photoURL}
                alt={userData.name}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== 'https://i.pravatar.cc/300?img=68') {
                    target.src = 'https://i.pravatar.cc/300?img=68';
                  }
                }}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-emerald-500 object-cover"
              />
            </div>

            <div className="flex-1 w-full text-left">
              {!isEditing ? (
                <>
                  <h1 className="text-4xl font-bold text-white mb-1 text-left">{userData.name}</h1>
                  <p className="text-gray-400 text-sm mb-3 text-left">Joined {userData.joinDate}</p>
                  <p className="text-gray-400 mb-6 text-left">{userData.email}</p>
                </>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">Full Name</label>
                    <input
                      type="text"
                      value={userData.name}
                      onChange={(e) => {
                        setUserData({ ...userData, name: e.target.value });
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                        errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-emerald-500'
                      }`}
                      placeholder="Enter your full name"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">Profile Image URL</label>
                    <input
                      type="url"
                      value={userData.photoURL}
                      onChange={(e) => {
                        setUserData({ ...userData, photoURL: e.target.value });
                        if (errors.photoURL) setErrors((prev) => ({ ...prev, photoURL: '' }));
                      }}
                      className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                        errors.photoURL ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-emerald-500'
                      }`}
                      placeholder="https://example.com/your-photo.jpg"
                      aria-invalid={!!errors.photoURL}
                    />
                    {errors.photoURL && <p className="mt-1 text-sm text-red-400">{errors.photoURL}</p>}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleUpdate}
              disabled={saving}
              className={`${isEditing ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-slate-700 hover:bg-slate-600'} disabled:opacity-70 disabled:cursor-not-allowed text-white px-8 py-2.5 rounded-lg font-semibold transition whitespace-nowrap self-start md:self-start`}
            >
              {isEditing ? (saving ? 'Saving...' : 'Save Changes') : 'Update Profile'}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center hover:border-emerald-500 transition-colors" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="text-5xl font-bold text-emerald-500 mb-3">{stat.value}</div>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          
          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700" data-aos="fade-up">
            <h2 className="text-2xl font-bold text-white mb-6">Skills I'm Learning</h2>
            <div className="space-y-3">
              {skillsLearning.map((skill, i) => (
                <div key={i} className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex items-center justify-between hover:border-emerald-500 transition">
                  <span className="text-gray-300">{skill}</span>
                  <span className="bg-slate-700 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium">
                    In Progress
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700" data-aos="fade-up">
            <h2 className="text-2xl font-bold text-white mb-6">Skills I'm Teaching</h2>
            <div className="space-y-3">
              {skillsTeaching.map((skill, i) => (
                <div key={i} className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex items-center justify-between hover:border-emerald-500 transition">
                  <span className="text-gray-300">{skill}</span>
                  <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Active
                  </span>
                </div>
              ))}
              <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2.5 rounded-lg font-medium transition">
                + Add New Skill
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700" data-aos="fade-up">
          <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex items-start">
                <div className={`w-10 h-10 bg-${activity.color}-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0`}>
                  <span className="text-white text-xl">✓</span>
                </div>
                <div>
                  <p className="text-white font-medium">{activity.title}</p>
                  <p className="text-gray-400 text-sm">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone - Delete Account */}
        <div className="mt-8 bg-slate-800 rounded-2xl p-8 border border-red-800" data-aos="fade-up">
          <h2 className="text-2xl font-bold text-white mb-3">Danger zone</h2>
          <p className="text-gray-400 mb-6">Delete your account and all associated data. This action cannot be undone.</p>
          <button
            onClick={() => setConfirmOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold transition cursor-pointer"
          >
            Delete account
          </button>
        </div>

        {confirmOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => !deleting && setConfirmOpen(false)} />
            <div className="relative bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-8 w-[92%] max-w-lg mx-auto shadow-xl">
              <button
                onClick={() => !deleting && setConfirmOpen(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-white"
                aria-label="Close"
                disabled={deleting}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">!</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Delete account?</h3>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                This will permanently delete your SkillSwap account. You will be signed out immediately. This action cannot be undone.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setConfirmOpen(false)}
                  disabled={deleting}
                  className="text-center bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-semibold transition border border-slate-600 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={async () => {
                    try {
                      setDeleting(true);
                      await deleteAccount();
                      toast.success('Account deleted');
                      navigate('/', { replace: true });
                    } catch (err) {
                      const msg = err?.code === 'auth/requires-recent-login'
                        ? 'Please reauthenticate and try again.'
                        : (err?.message || 'Failed to delete account');
                      toast.error(msg);
                    } finally {
                      setDeleting(false);
                      setConfirmOpen(false);
                    }
                  }}
                  disabled={deleting}
                  className="text-center bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {deleting ? 'Deleting...' : 'Delete account'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
