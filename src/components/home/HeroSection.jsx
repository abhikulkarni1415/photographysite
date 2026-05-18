import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import { useParallax } from '../../hooks/useParallax'
import ThreeCameraScene from './ThreeCameraScene'

const slides = [
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1472653525502-f9c681f9c3c7?auto=format&fit=crop&w=1600&q=80',
]

const HeroSection = () => {
  const titleRef = useRef(null)
  const { x, y } = useParallax()

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
    )
  }, [])

  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden border-b border-[#f2eadf]/10">
      <Swiper modules={[Autoplay, EffectFade]} effect="fade" autoplay={{ delay: 3500 }} loop className="absolute inset-0 z-0">
        {slides.map((image) => (
          <SwiperSlide key={image}>
            <img src={image} alt="Luxury wedding shoot" className="h-full w-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#130f0d]/88 via-[#17110d]/72 to-[#1f1812]/44" />
      <ThreeCameraScene />
      <div className="relative z-20 mx-auto flex min-h-[88vh] max-w-7xl items-center px-4 pb-8 pt-12 md:px-8 md:pb-0">
        <motion.div style={{ x: x * 12, y: y * 10 }} className="max-w-4xl pt-8 md:pt-0">
          <p className="mb-5 inline-flex rounded-full border border-[#f2eadf]/30 bg-[#2f2319]/50 px-4 py-1 text-[11px] uppercase tracking-[0.3em] text-[#f3c07f]">Wedding Photography & Films</p>
          <h1 ref={titleRef} className="font-display text-4xl leading-[0.95] text-[#fff3e4] sm:text-5xl lg:text-7xl">
            Natural Frames.
            <br />
            Timeless Memories.
          </h1>
          <p className="mt-6 max-w-2xl text-sm text-[#f8e7d4]/86 md:text-base">
            We craft wedding photos and films with soft natural tones, emotional storytelling, and a polished cinematic finish.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/portfolio" className="btn-primary">View Our Work</a>
            <a href="/contact" className="btn-secondary">Book Your Date</a>
          </div>
          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            <article className="rounded-2xl border border-[#f2eadf]/25 bg-[#2a1f18]/55 p-3 text-center">
              <p className="font-display text-3xl text-luxe-gold">500+</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f8e7d4]/75">Clients</p>
            </article>
            <article className="rounded-2xl border border-[#f2eadf]/25 bg-[#2a1f18]/55 p-3 text-center">
              <p className="font-display text-3xl text-luxe-gold">1200+</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f8e7d4]/75">Projects</p>
            </article>
            <article className="rounded-2xl border border-[#f2eadf]/25 bg-[#2a1f18]/55 p-3 text-center">
              <p className="font-display text-3xl text-luxe-gold">10+</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f8e7d4]/75">Years</p>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
