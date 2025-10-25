import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

function renderTitleWithUnderline(title, focus) {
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
}

const Hero = ({ slides }) => {
  return (
    <section className="relative mb-12 md:mb-16">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-[400px] md:h-[550px] hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full">
              <img 
                src={slide.image} 
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="text-center px-4 max-w-4xl">
                  <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4">
                    {renderTitleWithUnderline(slide.title, slide.focus)}
                  </h1>
                  <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8">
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
  );
};

export default Hero;
