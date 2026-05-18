import { useEffect, useState } from 'react'
import Seo from '../components/common/Seo'
import { testimonials as localTestimonials } from '../data/content'
import { fetchTestimonials } from '../services/supabaseService'

const TestimonialsPage = () => {
  const [items, setItems] = useState(localTestimonials)

  useEffect(() => {
    fetchTestimonials().then(setItems).catch(() => setItems(localTestimonials))
  }, [])

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <Seo title="Testimonials" description="What clients say about our premium service." />
      <h1 className="font-display text-4xl text-white md:text-6xl">Testimonials</h1>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.id || item.name} className="glass-card flex min-h-[250px] flex-col p-6">
            <p className="text-white/80">"{item.quote}"</p>
            <div className="mt-auto pt-4 flex items-center gap-3">
              <img src={item.image} alt={item.name} className="h-11 w-11 rounded-full object-cover" />
              <div>
                <h3 className="text-sm text-white">{item.name}</h3>
                <p className="text-xs text-luxe-gold">{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsPage
