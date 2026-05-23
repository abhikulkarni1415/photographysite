import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'
import { serviceGroups } from '../data/content'

const ServicesPage = () => (
  <section className="section-shell py-10 md:py-14">
    <Seo title="Services" description="Premium photography and creative design services." />
    <h1 className="font-display text-4xl text-white md:text-6xl">Services</h1>
    <p className="mt-4 max-w-3xl text-white/75">From cinematic wedding films to social media campaigns, every deliverable is crafted with premium attention to detail.</p>

    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {serviceGroups.map((service, idx) => {
        const Icon = service.icon
        return (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="glass-card flex h-full min-h-[420px] flex-col p-6"
          >
            <div className="inline-flex rounded-full bg-luxe-gold/20 p-3 text-luxe-gold"><Icon /></div>
            <h3 className="mt-4 font-display text-3xl text-white">{service.title}</h3>
            <p className="mt-2 text-white/75">{service.description}</p>
            <ul className="mt-4 grid gap-2 text-sm text-white/80">
              {service.items.map((item) => (
                <li key={item} className="rounded-lg bg-white/5 px-3 py-2">{item}</li>
              ))}
            </ul>
            <Link to={`/portfolio?service=${encodeURIComponent(service.title)}`} className="btn-primary mt-auto">
              Learn More
            </Link>
          </motion.article>
        )
      })}
    </div>
  </section>
)

export default ServicesPage
