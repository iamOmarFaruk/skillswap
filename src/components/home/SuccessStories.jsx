import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const SuccessStories = ({ testimonials }) => {
  return (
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
          pagination={{ clickable: true, bulletActiveClass: 'swiper-pagination-bullet-active' }}
          loop={true}
          className="success-stories-swiper"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-slate-900 rounded-xl p-8 border border-slate-700 hover:border-slate-600 transition-colors h-full flex flex-col" data-aos="fade-up">
                <div className="flex text-yellow-400 mb-4 text-lg">{'★'.repeat(5)}</div>
                <p className="text-gray-300 mb-6 italic leading-relaxed flex-grow">"{t.text}"</p>
                <div className="flex items-center">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <p className="text-white font-semibold">{t.name}</p>
                    <p className="text-gray-400 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SuccessStories;
