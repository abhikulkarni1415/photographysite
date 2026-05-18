import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { testimonials } from '../../data/content'

const TestimonialsPreview = () => (
  <section className="mx-auto mt-24 max-w-7xl px-4 pb-10 md:px-8">
    <p className="text-xs uppercase tracking-[0.25em] text-luxe-gold">Testimonials</p>
    <h2 className="font-display text-3xl text-[#fff3e4] md:text-5xl">Loved by Couples and Brands</h2>
    <Swiper modules={[Autoplay]} autoplay={{ delay: 2800 }} loop spaceBetween={18} slidesPerView={1} breakpoints={{ 960: { slidesPerView: 2 } }} className="mt-8">
      {testimonials.map((item) => (
        <SwiperSlide key={item.id} className="h-auto">
          <motion.article whileHover={{ y: -4 }} className="glass-card flex h-full min-h-[260px] flex-col rounded-[1.6rem] p-6">
            <p className="text-[#f8e7d4]/84">"{item.quote}"</p>
            <div className="mt-auto pt-5 flex items-center gap-3">
              <img src={item.image} alt={item.name} className="h-12 w-12 rounded-full object-cover" />
              <div>
                <h4 className="text-sm font-semibold text-[#fff3e4]">{item.name}</h4>
                <p className="text-xs text-luxe-gold">{item.role}</p>
              </div>
            </div>
          </motion.article>
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
)

export default TestimonialsPreview
