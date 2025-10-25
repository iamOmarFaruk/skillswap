import { useEffect, useState } from 'react';
import PageTitle from '../components/PageTitle';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const { user } = useAuth();
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    photoURL: '',
    phone: '',
    location: '',
    bio: '',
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

  const handleUpdate = () => {
    if (isEditing) {
      toast.success('Profile updated successfully!');
    }
    setIsEditing(!isEditing);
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
              {isEditing && (
                <button className="absolute bottom-2 right-2 bg-emerald-500 text-white p-3 rounded-full hover:bg-emerald-600 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              )}
            </div>

            <div className="flex-1 w-full text-left">
              {!isEditing ? (
                <>
                  <h1 className="text-4xl font-bold text-white mb-1 text-left">{userData.name}</h1>
                  <p className="text-gray-400 text-sm mb-3 text-left">Joined {userData.joinDate}</p>
                  <p className="text-gray-400 mb-6 text-left">{userData.email}</p>
                  {(userData.phone || userData.location) && (
                    <div className="flex flex-wrap justify-start items-center gap-4 mb-6 text-sm text-left">
                      {userData.phone && <span className="text-gray-300">{userData.phone}</span>}
                      {userData.location && <span className="text-gray-300">{userData.location}</span>}
                    </div>
                  )}
                  <p className="text-gray-300 text-left">{userData.bio}</p>
                </>
              ) : (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Full Name"
                  />
                  <input
                    type="email"
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Email"
                  />
                  <input
                    type="tel"
                    value={userData.phone}
                    onChange={(e) => setUserData({...userData, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Phone"
                  />
                  <input
                    type="text"
                    value={userData.location}
                    onChange={(e) => setUserData({...userData, location: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Location"
                  />
                  <textarea
                    value={userData.bio}
                    onChange={(e) => setUserData({...userData, bio: e.target.value})}
                    rows="3"
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Bio"
                  />
                </div>
              )}
            </div>

            <button
              onClick={handleUpdate}
              className={`${isEditing ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-slate-700 hover:bg-slate-600'} text-white px-8 py-2.5 rounded-lg font-semibold transition whitespace-nowrap self-start md:self-start`}
            >
              {isEditing ? 'Save Changes' : 'Update Profile'}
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
      </div>
    </div>
  );
};

export default Profile;
