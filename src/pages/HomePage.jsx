import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiCheck, FiInstagram, FiPlay, FiStar } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'
import { DEFAULT_HOMEPAGE_SETTINGS, getHomepageSettings } from '../services/supabaseService'

const ThreeCameraScene = lazy(() => import('../components/home/ThreeCameraScene'))

const defaultFeaturedServices = [
  {
    name: 'Photography',
    description: 'Elegant visual storytelling with cinematic framing and emotional depth.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Videography',
    description: 'Luxury-grade wedding films and event reels crafted with premium motion aesthetics.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Graphic Design',
    description: 'Print and digital design systems that elevate your brand presence instantly.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Social Media Design',
    description: 'Scroll-stopping social creatives tuned for engagement and conversions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Wedding Invitation Cards',
    description: 'Sophisticated invitation suites that set the tone for unforgettable celebrations.',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Album Design',
    description: 'Museum-quality layouts for timeless stories, from intimate moments to grand events.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
  },
]

const defaultProjects = [
  {
    title: 'The Silk Campaign',
    subtitle: 'Fashion Story',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    height: 'h-[300px] md:h-[460px]',
  },
  {
    title: 'Aerial Horizon',
    subtitle: 'Travel Editorial',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    height: 'h-[300px] md:h-[320px]',
  },
  {
    title: 'Shadow and Skin',
    subtitle: 'Portrait Set',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80',
    height: 'h-[300px] md:h-[380px]',
  },
  {
    title: 'Candid Wedding Moments',
    subtitle: 'Photography Story',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    height: 'h-[300px] md:h-[420px]',
  },
]

const testimonials = [
  {
    name: 'Anika Roy',
    role: 'Creative Director, Maison Reeve',
    quote: 'Their visual language elevated our campaign to a truly world-class level. Every frame felt intentional and iconic.',
  },
  {
    name: 'Rohan Malhotra',
    role: 'Wedding Client',
    quote: 'The final film felt like a feature documentary of our story. Elegant, emotional, and beautifully paced.',
  },
]

const fallbackInstagramFeed = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506629905607-56c0f3379f84?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=600&q=80',
]

const localHighlightModules = import.meta.glob('../assets/media/highlights/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
})

const localHighlights = Object.entries(localHighlightModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, image]) => image)

const defaultInstagramFeed = localHighlights.length ? localHighlights : fallbackInstagramFeed

const useHomepageSettings = () => {
  const [settings, setSettings] = useState(DEFAULT_HOMEPAGE_SETTINGS)

  useEffect(() => {
    let mounted = true
    getHomepageSettings()
      .then((nextSettings) => {
        if (mounted) setSettings(nextSettings)
      })
      .catch(() => {
        if (mounted) setSettings(DEFAULT_HOMEPAGE_SETTINGS)
      })

    return () => {
      mounted = false
    }
  }, [])

  return settings
}

const mergeImages = (defaults, overrides = []) =>
  defaults.map((item, index) => ({
    ...item,
    image: overrides[index] || item.image,
  }))

const fadeIn = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: 'easeOut' },
}

const HomePage = () => {
  const homepageSettings = useHomepageSettings()
  const [activeHero, setActiveHero] = useState(0)

  const heroSlides = homepageSettings.heroSlides?.length ? homepageSettings.heroSlides : DEFAULT_HOMEPAGE_SETTINGS.heroSlides
  const featuredServices = useMemo(
    () => mergeImages(defaultFeaturedServices, homepageSettings.featuredServices),
    [homepageSettings.featuredServices],
  )
  const projects = useMemo(
    () => mergeImages(defaultProjects, homepageSettings.projectImages),
    [homepageSettings.projectImages],
  )
  const instagramFeed = homepageSettings.instagramFeed?.length ? homepageSettings.instagramFeed : defaultInstagramFeed

  useEffect(() => {
    if (heroSlides.length <= 1) return undefined

    const timer = window.setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroSlides.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [heroSlides.length])

  useEffect(() => {
    setActiveHero(0)
  }, [heroSlides.length])

  const heroImage = heroSlides[activeHero] || heroSlides[0]

  return (
    <>
    <Seo
      title="Home"
      description="Luxury cinematic photography portfolio for weddings, fashion, portraits, and brand storytelling."
    />

    <section className="relative isolate min-h-screen overflow-hidden border-b border-white/10">
      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-[0.72] contrast-[1.08] saturate-[0.9]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#055365]/82 via-[#0d5f72]/66 to-[#e08f60]/62" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(244,130,69,0.28),transparent_30%),radial-gradient(circle_at_20%_38%,rgba(44,141,146,0.24),transparent_40%),radial-gradient(circle_at_80%_66%,rgba(13,90,111,0.24),transparent_42%),linear-gradient(176deg,rgba(2,45,58,0.62),rgba(7,60,76,0.5)_46%,rgba(26,40,54,0.54)_100%)]" />
      <div className="lens-ring -right-24 top-28 h-64 w-64" />
      <div className="lens-ring -left-14 bottom-20 h-48 w-48" />
      <div className="pointer-events-none absolute inset-0 bg-grain" />
      <Suspense fallback={null}>
        <ThreeCameraScene />
      </Suspense>

      <div className="section-shell relative z-20 flex min-h-screen items-center py-28 lg:py-24">
        <div className="max-w-3xl lg:max-w-[72rem] lg:scale-[0.82] lg:origin-left">
          <motion.p
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex rounded-full border border-[#f0b76a]/45 bg-[#045264]/58 px-5 py-2 text-[11px] uppercase tracking-[0.35em] text-[#f8e7cf]"
          >
            Anandi Creation
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="text-5xl leading-[0.88] text-[#f8eee0] sm:text-6xl lg:text-8xl"
          >
            Luxury Frames for
            <br />
            Signature Stories.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-[#d5c0a8]"
          >
            Anandi Creation crafts emotionally resonant visual narratives for weddings, fashion campaigns, and premium
            personal brands through meticulous composition, cinematic light, and editorial storytelling.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link to="/portfolio" className="btn-primary">
              Explore Portfolio <FiArrowUpRight className="ml-2" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Book a Consultation
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-12 grid max-w-2xl gap-3 sm:grid-cols-3"
          >
            {[
              { label: 'Projects', value: '1.2K+' },
              { label: 'Global Clients', value: '420+' },
              { label: 'Years Experience', value: '10+' },
            ].map((stat) => (
              <article key={stat.label} className="glass-panel rounded-2xl p-4">
                <p className="text-3xl text-[#e8d9b8]">{stat.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[#9e978e]">{stat.label}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>

    <motion.section {...fadeIn} className="section-shell py-24">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8a82e]">Featured Services</p>
          <h2 className="mt-4 text-4xl text-[#f0ece5] md:text-6xl">Crafted For Premium Delivery</h2>
        </div>
        <Link to="/services" className="btn-secondary">View Services</Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredServices.map((item) => (
          <motion.article
            key={item.name}
            whileHover={{ y: -8, rotateX: 1.6, rotateY: -1.6 }}
            transition={{ duration: 0.35 }}
            className="group neu-panel relative overflow-hidden rounded-3xl"
          >
            <img src={item.image} alt={item.name} className="h-72 w-full object-cover opacity-80 transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d0b09]/35 to-[#0d0b09]/90" />
            <div className="absolute bottom-0 p-5">
              <h3 className="text-2xl text-[#f0ece5]">{item.name}</h3>
              <p className="mt-2 text-sm text-[#9e978e]">{item.description}</p>
              <Link to="/services" className="mt-4 inline-flex text-xs uppercase tracking-[0.25em] text-[#f0b76a]">
                Learn More
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>

    <motion.section {...fadeIn} className="section-shell py-8 md:py-14">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8a82e]">Signature Projects</p>
          <h2 className="mt-4 text-4xl md:text-6xl">Immersive Visual Stories</h2>
        </div>
      </div>
      <div className="columns-1 gap-5 space-y-5 md:columns-2">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            whileHover={{ scale: 1.01 }}
            className="group glass-panel relative mb-5 break-inside-avoid overflow-hidden rounded-3xl"
          >
            <img src={project.image} alt={project.title} className={`${project.height} w-full object-cover transition duration-700 group-hover:scale-110`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#c8a82e]">{project.subtitle}</p>
              <h3 className="mt-2 text-3xl text-[#f0ece5]">{project.title}</h3>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>

    <motion.section {...fadeIn} className="section-shell py-24">
      <article className="glass-panel rounded-3xl p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-[#c8a82e]">About the Studio</p>
        <h2 className="mt-4 text-4xl md:text-5xl">A Studio Built for Emotional Precision</h2>
        <p className="mt-5 text-[#9e978e]">
          Our team blends documentary instinct, fashion discipline, and cinematic language to create distinct visual identities.
          Every frame is designed to feel intimate, intentional, and artfully timeless.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {['Color science calibrated workflow', 'Hybrid photo + film production', 'Global destination logistics', 'Luxury publication-ready retouching'].map((item) => (
            <p key={item} className="flex items-center gap-2 text-sm text-[#f0ece5]">
              <FiCheck className="text-[#c8a82e]" /> {item}
            </p>
          ))}
        </div>
      </article>
    </motion.section>

    <motion.section {...fadeIn} className="section-shell pb-20">
      <div className="grid gap-7 lg:grid-cols-2">
        {testimonials.map((item) => (
          <article key={item.name} className="glass-panel rounded-3xl p-8">
            <div className="mb-4 flex gap-1 text-[#c8a82e]">{Array.from({ length: 5 }).map((_, i) => <FiStar key={i} />)}</div>
            <p className="text-lg leading-relaxed text-[#f0ece5]">"{item.quote}"</p>
            <p className="mt-6 text-sm font-medium text-[#e8d9b8]">{item.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#6e6860]">{item.role}</p>
          </article>
        ))}
      </div>
    </motion.section>

    <motion.section {...fadeIn} className="section-shell py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8a82e]">Studio Feed</p>
          <h2 className="mt-4 text-4xl md:text-6xl">Instagram-style Highlights</h2>
          <p className="mt-3 text-sm text-[#d5c0a8]">Add your own photos in src/assets/media/highlights and they will appear here automatically.</p>
        </div>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn-secondary">
          <FiInstagram className="mr-2" /> Follow
        </a>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {instagramFeed.map((image, index) => (
          <motion.article key={image} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="group glass-panel overflow-hidden rounded-3xl">
            <img src={image} alt={`Instagram preview ${index + 1}`} className="h-56 w-full object-cover transition duration-500 group-hover:scale-110" />
          </motion.article>
        ))}
      </div>
    </motion.section>

    <motion.section {...fadeIn} className="section-shell py-16 pb-28">
      <div className="glass-panel relative overflow-hidden rounded-3xl p-8 md:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-52 w-52 rounded-full border border-[#c8a82e]/25" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full border border-[#e8d9b8]/20" />
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8a82e]">Contact / Booking</p>
        <h2 className="mt-4 max-w-3xl text-4xl md:text-6xl">Ready to Create an Unforgettable Visual Legacy?</h2>
        <p className="mt-5 max-w-2xl text-[#9e978e]">
          Tell us about your event, campaign, or editorial concept. We will craft a tailored production timeline and creative direction.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/contact" className="btn-primary">Start a Project</Link>
          <Link to="/videos" className="btn-secondary">
            <FiPlay className="mr-2" /> Watch Reels
          </Link>
        </div>
      </div>
    </motion.section>
    </>
  )
}

export default HomePage
