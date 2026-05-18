import { motion } from 'framer-motion'
import Seo from '../components/common/Seo'
import { timeline } from '../data/content'

const principles = [
  {
    title: 'Human-Centered Storytelling',
    text: 'Every frame is built around emotion first, so your memories feel authentic, warm, and timeless.',
  },
  {
    title: 'Natural Color Language',
    text: 'We deliver balanced tones, skin-friendly grading, and elegant compositions that stay beautiful for years.',
  },
  {
    title: 'Crafted End-to-End',
    text: 'From planning to final edits, we keep a clear, collaborative workflow for stress-free creative delivery.',
  },
]

const AboutPage = () => (
  <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
    <Seo title="About" description="Our story and creative process." />
    <h1 className="font-display text-4xl text-white md:text-6xl">About Anandi Creation</h1>
    <p className="mt-4 max-w-3xl text-white/75">We create wedding and celebration visuals with a natural look, cinematic depth, and a strong focus on genuine emotions.</p>

    <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <article className="glass-card p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-luxe-gold">Who We Are</p>
        <h2 className="mt-3 font-display text-3xl text-white">A Studio Built on Trust and Detail</h2>
        <p className="mt-4 text-white/75">Anandi Creation combines photography, videography, album design, and creative brand visuals under one disciplined process. We focus on meaningful storytelling, subtle luxury, and polished delivery that feels personal instead of generic.</p>
      </article>
      <article className="glass-card p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-luxe-gold">How We Work</p>
        <ul className="mt-4 space-y-3 text-sm text-white/80">
          <li className="rounded-xl bg-white/5 px-4 py-3">1. Discovery call and mood planning</li>
          <li className="rounded-xl bg-white/5 px-4 py-3">2. Event coverage with cinematic framing</li>
          <li className="rounded-xl bg-white/5 px-4 py-3">3. Editing with natural tones and clean finish</li>
          <li className="rounded-xl bg-white/5 px-4 py-3">4. Final delivery with albums, reels, and archive</li>
        </ul>
      </article>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {timeline.map((item) => (
        <motion.article key={item.year} whileInView={{ opacity: [0, 1], y: [20, 0] }} viewport={{ once: true }} className="glass-card p-5">
          <p className="text-sm text-luxe-gold">{item.year}</p>
          <h3 className="font-display text-2xl text-white">{item.title}</h3>
          <p className="text-white/75">{item.text}</p>
        </motion.article>
      ))}
    </div>

    <h2 className="mt-16 font-display text-3xl text-white">Our Principles</h2>
    <div className="mt-6 grid gap-5 md:grid-cols-3">
      {principles.map((item) => (
        <article key={item.title} className="glass-card p-6">
          <h4 className="font-display text-2xl text-white">{item.title}</h4>
          <p className="mt-3 text-sm text-white/75">{item.text}</p>
        </article>
      ))}
    </div>
  </section>
)

export default AboutPage
