import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { skillsData, topProviders } from '../data/skillsData';

const Home = () => {
  
  const heroSlides = [
    {
      id: 1,
      title: "Learn New Skills Locally",
      focus: "Skills",
      subtitle: "Connect with expert instructors in your community",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Share Your Expertise",
      focus: "Expertise",
      subtitle: "Teach what you love and earn while doing it",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Build Your Community",
      focus: "Community",
      subtitle: "Exchange skills, make connections, grow together",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&h=600&fit=crop",
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const renderTitleWithUnderline = (title, focus) => {
    if (!focus) return title;
    const parts = title.split(new RegExp(`(${focus})`, 'i'));
    return (
      <>
        {parts.map((part, i) => {
          const isFocus = part.toLowerCase() === focus.toLowerCase();
          if (!isFocus) return <span key={i}>{part}</span>;
          return (
            <span key={i} className="relative inline-block">
              <span className="relative z-10">{part}</span>
              {/* Curly underline */}
              <svg
                viewBox="0 0 120 12"
                preserveAspectRatio="none"
                className="absolute left-0 right-0 -bottom-2 w-full h-3"
                aria-hidden="true"
              >
                <path
                  d="M2,10 C15,2 25,12 40,6 C55,0 65,12 80,6 C95,0 105,12 118,4"
                  fill="none"
                  stroke="url(#grad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          );
        })}
      </>
    );
  };

  return (
    <div className="bg-slate-900">
      <PageTitle title="Home" />
      
      {/* Hero Section */}
      <section className="relative mb-12 md:mb-16">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="h-[400px] md:h-[550px] hero-swiper"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-full">
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <div className="text-center px-4 max-w-4xl">
                    <h1
                      className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4"
                    >
                      {renderTitleWithUnderline(slide.title, slide.focus)}
                    </h1>
                    <p
                      className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8"
                    >
                      {slide.subtitle}
                    </p>
                    <Link
                      to="/register"
                      className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 rounded-lg font-semibold text-lg transition-colors duration-300 inline-flex items-center justify-center cursor-pointer"
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Popular Skills */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Popular <span className="text-emerald-500">Skills</span>
            </h2>
            <p className="text-gray-400 text-lg">Discover trending skills in your community</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillsData.map((skill, index) => (
              <div 
                key={skill.id}
                className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 cursor-pointer group hover:scale-105"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-48">
                  <img 
                    src={skill.image} 
                    alt={skill.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-emerald-500 text-white px-3 py-1 rounded-full font-semibold text-sm">
                    ${skill.price}/hr
                  </div>
                </div>
                
                <div className="p-5">
                  <span className="bg-slate-700 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium">
                    {skill.category}
                  </span>
                  
                  <h3 className="text-xl font-bold text-white mt-3 mb-2">
                    {skill.name}
                  </h3>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400 text-sm">
                      {'★'.repeat(Math.floor(skill.rating))}
                      {'☆'.repeat(5 - Math.floor(skill.rating))}
                    </div>
                    <span className="text-white ml-2 font-semibold">{skill.rating}</span>
                    <span className="text-gray-400 ml-2 text-sm">({skill.reviews})</span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {skill.description}
                  </p>
                  
                  <Link 
                    to={`/skill/${skill.id}`}
                    className="block w-full bg-emerald-500 hover:bg-emerald-600 text-white text-center py-2.5 rounded-lg font-semibold transition-colors duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Providers */}
      <section className="bg-slate-800 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Top Rated <span className="text-emerald-500">Providers</span>
            </h2>
            <p className="text-gray-400 text-lg">Learn from the best in your community</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topProviders.map((provider, index) => (
              <div 
                key={provider.id}
                className="bg-slate-900 rounded-xl p-6 text-center cursor-pointer group border border-slate-700 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 hover:scale-105"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <img 
                  src={provider.image} 
                  alt={provider.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-emerald-500"
                />
                <h3 className="text-xl font-bold text-white mb-2">{provider.name}</h3>
                <p className="text-emerald-400 font-semibold mb-2">{provider.specialty}</p>
                
                <div className="flex items-center justify-center mb-2">
                  <div className="flex text-yellow-400 text-sm">
                    {'★'.repeat(Math.floor(provider.rating))}
                  </div>
                  <span className="text-white ml-2 font-semibold">{provider.rating}</span>
                </div>
                
                <p className="text-gray-400 text-sm mb-3">{provider.students} students</p>
                <p className="text-gray-500 text-xs">{provider.skills}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How It <span className="text-emerald-500">Works</span>
            </h2>
            <p className="text-gray-400 text-lg">Get started in three simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: 1, title: 'Browse Skills', desc: 'Explore hundreds of skills taught by local experts. Filter by category, price, and location.' },
              { step: 2, title: 'Book a Session', desc: 'Choose your preferred time and book directly with the provider. Get instant confirmation.' },
              { step: 3, title: 'Learn & Grow', desc: 'Attend your session, learn new skills, and rate your experience to help others.' }
            ].map((item, index) => (
              <div key={item.step} className="text-center" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Success <span className="text-emerald-500">Stories</span>
            </h2>
            <p className="text-gray-400 text-lg">What our community has to say</p>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={32}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ 
              clickable: true,
              bulletActiveClass: 'swiper-pagination-bullet-active'
            }}
            loop={true}
            className="success-stories-swiper"
          >
            {[
              { name: 'Sarah Johnson', role: 'Web Developer', img: 32, text: 'I learned web development from David and landed my dream job within 3 months. SkillSwap changed my life!' },
              { name: 'Mike Rodriguez', role: 'Music Teacher', img: 15, text: 'As a guitar instructor, SkillSwap helped me connect with passionate students in my area. It\'s been amazing!' },
              { name: 'Emily Chen', role: 'Yoga Enthusiast', img: 20, text: 'The yoga sessions I found through SkillSwap have transformed my physical and mental health. Highly recommend!' },
              { name: 'James Wilson', role: 'Graphic Designer', img: 45, text: 'Found amazing design mentorship through SkillSwap. The feedback I got helped me land freelance clients immediately!' },
              { name: 'Lisa Anderson', role: 'Language Learner', img: 28, text: 'Learned Spanish from a native speaker in my area. The personalized approach is so much better than apps!' },
              { name: 'David Martinez', role: 'Photography Tutor', img: 60, text: 'Teaching photography through SkillSwap has become my main income. Best platform for skill exchange!' },
              { name: 'Rachel Green', role: 'Business Student', img: 35, text: 'Connected with a marketing professional who mentored me. Got my internship thanks to the skills I learned!' },
              { name: 'Alex Thompson', role: 'Fitness Trainer', img: 50, text: 'Found clients for my personal training sessions through SkillSwap. Community is amazing and supportive!' }
            ].map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-slate-900 rounded-xl p-8 border border-slate-700 hover:border-slate-600 transition-colors h-full flex flex-col" data-aos="fade-up">
                  <div className="flex text-yellow-400 mb-4 text-lg">
                    {'★'.repeat(5)}
                  </div>
                  <p className="text-gray-300 mb-6 italic leading-relaxed flex-grow">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <img 
                      src={`https://i.pravatar.cc/150?img=${testimonial.img}`} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <p className="text-white font-semibold">{testimonial.name}</p>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div 
            className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl p-10 md:p-12 text-center"
            data-aos="zoom-in"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of learners and instructors in your community. Start your journey today!
            </p>
            <Link 
              to="/register"
              className="inline-block bg-white hover:bg-gray-100 text-emerald-600 px-6 py-3 rounded-lg font-bold text-base sm:text-lg sm:px-8 sm:py-3.5 transition-colors duration-300 shadow-lg whitespace-nowrap"
            >
              Join SkillSwap Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
