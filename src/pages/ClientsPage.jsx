import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import Seo from '../components/common/Seo'
import { stats } from '../data/content'

const logos = ['Aurora Hotels', 'Velvet Weddings', 'Royal Estate', 'Bloom Couture', 'Studio Nine', 'The Marquee']

const ClientsPage = () => (
  <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
    <Seo title="Clients" description="Trusted by premium wedding and lifestyle brands." />
    <h1 className="font-display text-4xl text-white md:text-6xl">Happy Clients</h1>
    <div className="mt-10 grid gap-4 md:grid-cols-3">
      {stats.slice(0, 3).map((item) => (
        <article key={item.label} className="glass-card p-6 text-center">
          <p className="font-display text-5xl text-luxe-gold">{item.value}{item.suffix}</p>
          <p className="mt-1 text-sm uppercase tracking-[0.2em] text-white/70">{item.label}</p>
        </article>
      ))}
    </div>
    <h2 className="mt-12 text-2xl text-white">Brand Collaborations</h2>
    <Swiper modules={[Autoplay]} autoplay={{ delay: 1800 }} loop breakpoints={{ 320: { slidesPerView: 2 }, 860: { slidesPerView: 4 } }} className="mt-6">
      {logos.map((name) => (
        <SwiperSlide key={name}>
          <div className="mx-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-white/85">{name}</div>
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
)

export default ClientsPage
