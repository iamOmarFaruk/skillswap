import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import PageTitle from '../components/PageTitle';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const SkillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useData();
  const { user } = useAuth();
  const skills = data.skills.read();
  const skill = skills.find(s => s.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  // Autofill form with logged-in user's info
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.displayName || '',
        email: user.email || ''
      });
    }
  }, [user]);

  if (!skill) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Skill Not Found</h1>
          <button 
            onClick={() => navigate('/')}
            className="bg-emerald-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-emerald-600 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success(`🎉 Session booked with ${skill.instructor}!`, { duration: 4000 });
    setFormData({ name: '', email: '' });
  };

  return (
    <div className="min-h-screen bg-slate-900 py-8 md:py-12">
      <PageTitle title={`${skill.name}`} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="mb-6 text-emerald-500 hover:text-emerald-400 transition flex items-center cursor-pointer"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden mb-8" data-aos="fade-up">
              <img 
                src={skill.image} 
                alt={skill.name}
                className="w-full h-96 object-cover"
              />
            </div>

            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700" data-aos="fade-up">
              <div className="flex gap-3 mb-4">
                <span className="bg-slate-700 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium">
                  {skill.category}
                </span>
                <span className="bg-slate-700 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {skill.level}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {skill.name}
              </h1>

              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 text-xl">
                  {'★'.repeat(Math.floor(skill.rating))}
                  {'☆'.repeat(5 - Math.floor(skill.rating))}
                </div>
                <span className="text-white ml-3 font-semibold text-lg">{skill.rating}</span>
                <span className="text-gray-400 ml-3">({skill.reviews} reviews)</span>
              </div>

              {/* Instructor */}
              <div className="flex items-center mb-8 p-6 bg-slate-900 rounded-lg border border-slate-700">
                <img 
                  src={skill.instructorImage} 
                  alt={skill.instructor}
                  className="w-16 h-16 rounded-full border-4 border-emerald-500"
                />
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Taught by</p>
                  <p className="text-white font-bold text-xl">{skill.instructor}</p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">About This Skill</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Details (2x2 grid) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                  <h3 className="text-white font-semibold mb-2">Duration</h3>
                  <p className="text-gray-400">{skill.duration}</p>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                  <h3 className="text-white font-semibold mb-2">Location</h3>
                  <p className="text-gray-400">{skill.location}</p>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                  <h3 className="text-white font-semibold mb-2">Slots Available</h3>
                  <p className="text-gray-400">{skill.slotsAvailable ?? 0}</p>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                  <h3 className="text-white font-semibold mb-2">Availability</h3>
                  <p className="text-gray-400">{skill.availability}</p>
                </div>
              </div>

              {/* What You'll Learn */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">What You'll Learn</h2>
                <ul className="space-y-3">
                  {[
                    `Comprehensive understanding of ${skill.name.toLowerCase()} fundamentals`,
                    'Hands-on practice with real-world applications',
                    'Personalized feedback and guidance from experienced instructor',
                    'Tips and techniques used by professionals'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-300">
                      <svg className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 sticky top-24" data-aos="fade-up">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-emerald-500 mb-2">
                  ${skill.price}
                </div>
                <p className="text-gray-400">for the full course</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold text-white mb-4">Book a Session</h3>
                
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                    placeholder="john@example.com"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-bold text-lg transition cursor-pointer"
                >
                  Book Now
                </button>

                <p className="text-gray-400 text-sm text-center">
                  You won't be charged yet
                </p>
              </form>

              <div className="mt-8 pt-8 border-t border-slate-700">
                <h4 className="text-white font-semibold mb-4">What's Included:</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {['One-on-one instruction', 'Materials provided', 'Flexible scheduling', 'Money-back guarantee'].map((item, i) => (
                    <li key={i} className="flex items-center">
                      <svg className="w-5 h-5 text-emerald-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
