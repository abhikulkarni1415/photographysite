import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { serviceGroups } from '../../data/content'

const ServicesPreview = () => (
  <section className="mx-auto mt-24 max-w-7xl px-4 md:px-8">
    <div className="mb-9 flex items-end justify-between gap-5">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-[#e2ae82]">Services</p>
        <h2 className="font-display text-3xl text-[#fff3e4] md:text-5xl">Creative Solutions for Every Story</h2>
        <p className="mt-3 max-w-2xl text-sm text-[#f4e2cc]/78 md:text-base">
          End-to-end visual services crafted with premium production quality, brand consistency, and storytelling depth.
        </p>
      </div>
      <Link to="/services" className="btn-secondary">View All</Link>
    </div>

    <div className="mb-5 h-px w-full bg-gradient-to-r from-[#e08f60]/35 via-[#0d5f72]/35 to-transparent" />

    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3400, disableOnInteraction: false }}
      loop
      grabCursor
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
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group h-full rounded-2xl border border-[#d6b08e]/28 bg-gradient-to-br from-[#e8b989]/20 via-[#0d5f72]/14 to-[#084a5b]/20 p-[1px]"
            >
              <div className="flex h-full flex-col rounded-2xl border border-[#f3dcc5]/14 bg-[linear-gradient(150deg,rgba(16,11,8,0.78),rgba(8,52,65,0.74))] p-5 shadow-[0_18px_36px_rgba(0,0,0,0.35)] transition duration-300 group-hover:-translate-y-1 group-hover:border-[#e2ae82]/34 group-hover:shadow-[0_22px_46px_rgba(3,25,33,0.52)]">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="inline-flex rounded-xl border border-[#e2ae82]/30 bg-[#e2ae82]/14 p-3 text-[#e8be96]">
                    <Icon size={20} />
                  </div>
                  <span className="rounded-full border border-[#2ea0b3]/32 bg-[#0d5f72]/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.24em] text-[#8fc8d3]">
                    Premium
                  </span>
                </div>

                <h3 className="font-display text-[1.65rem] leading-tight text-[#fff3e4]">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#f0deca]/84">{service.description}</p>

                <ul className="mt-4 space-y-2 text-sm text-[#f0deca]/86">
                  {service.items.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e08f60]/90" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <Link to="/services" className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#e3b588] transition-colors duration-300 group-hover:text-[#f0c59d]">
                    Learn More
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </motion.article>
          </SwiperSlide>
        )
      })}
    </Swiper>
  </section>
)

export default ServicesPreview
