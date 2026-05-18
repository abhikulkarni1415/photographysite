import { motion } from 'framer-motion'
import { stats } from '../../data/content'

const StatsSection = () => (
  <section className="mx-auto mt-16 grid max-w-7xl gap-5 px-4 md:grid-cols-2 md:px-8 lg:grid-cols-4">
    {stats.map((item, index) => (
      <motion.article
        key={item.label}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: index * 0.12 }}
        className="glass-card relative overflow-hidden rounded-[1.6rem] p-6"
      >
        <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[2.2rem] bg-luxe-gold/16" />
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#f8e7d4]/72">{item.label}</p>
        <h3 className="mt-3 font-display text-5xl leading-none text-luxe-gold md:text-6xl">{item.value}{item.suffix}</h3>
        <div className="mt-5 h-px w-full bg-gradient-to-r from-luxe-gold/60 to-transparent" />
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#f8e7d4]/60">Trusted Deliveries</p>
      </motion.article>
    ))}
  </section>
)

export default StatsSection
