import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { serviceGroups } from '../../data/content'

const ServicesPreview = () => (
  <section className="mx-auto mt-24 max-w-7xl px-4 md:px-8">
    <div className="mb-8 flex items-end justify-between gap-5">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-luxe-gold">Services</p>
        <h2 className="font-display text-3xl text-[#fff3e4] md:text-5xl">Creative Solutions for Every Story</h2>
      </div>
      <Link to="/services" className="btn-secondary">View All</Link>
    </div>
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 2400, disableOnInteraction: false }}
      loop
      spaceBetween={18}
      slidesPerView={1}
      breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
      className="mt-2"
    >
      {serviceGroups.map((service, index) => {
        const Icon = service.icon
        return (
          <SwiperSlide key={service.title} className="h-auto">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group h-full rounded-2xl border border-[#f4ddc3]/30 bg-gradient-to-br from-[#fff0df]/22 to-[#d09d66]/10 p-[1px]"
            >
              <div className="glass-card flex h-full flex-col rounded-2xl p-5 transition group-hover:-translate-y-1">
                <div className="inline-flex rounded-full bg-luxe-gold/25 p-3 text-luxe-gold"><Icon size={22} /></div>
                <h3 className="mt-4 font-display text-2xl text-[#fff3e4]">{service.title}</h3>
                <p className="mt-2 text-sm text-[#f9e9d6]/82">{service.description}</p>
                <ul className="mt-4 space-y-1 text-sm text-[#f9e9d6]/84">
                  {service.items.slice(0, 3).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <Link to="/services" className="mt-auto pt-5 text-sm text-luxe-gold">Learn More</Link>
              </div>
            </motion.article>
          </SwiperSlide>
        )
      })}
    </Swiper>
  </section>
)

export default ServicesPreview
