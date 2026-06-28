import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaStar, FaQuoteRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../../constants';

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background:'#07080F' }}>
      {/* Blue top strip */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background:'#003087' }}/>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-3 justify-center">Customer Reviews</span>
          <h2 className="font-montserrat font-black text-white" style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
            What Our <span style={{ color:'#E31837' }}>Customers Say</span>
          </h2>
          <p className="font-poppins text-sm text-white/40 mt-3 max-w-lg mx-auto">
            Thousands of satisfied customers across Pakistan trust Khyber Motors.
          </p>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay:4500, disableOnInteraction:false }}
          pagination={{ clickable:true }}
          breakpoints={{ 640:{ slidesPerView:2 }, 1024:{ slidesPerView:3 } }}
          className="pb-12"
        >
          {TESTIMONIALS.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="rounded-xl p-6 h-full flex flex-col relative overflow-hidden"
                style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}>
                {/* Quote icon */}
                <FaQuoteRight className="absolute top-4 right-5 opacity-10" size={32} style={{ color:'#E31837' }}/>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length:t.rating }).map((_,j) => (
                    <FaStar key={j} size={11} style={{ color:'#E31837' }}/>
                  ))}
                </div>

                <p className="font-poppins text-sm text-white/55 leading-relaxed flex-1 mb-6">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor:'rgba(255,255,255,0.07)' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-montserrat font-black text-sm text-white"
                    style={{ background:'#E31837' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-montserrat font-bold text-sm text-white">{t.name}</p>
                    <p className="font-poppins text-xs text-white/35">{t.role}</p>
                  </div>
                </div>

                {/* Red bottom line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 hover:scale-x-100 origin-left transition-transform duration-500"
                  style={{ background:'#E31837' }}/>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
