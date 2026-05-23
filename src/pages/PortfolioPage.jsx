import { useEffect, useMemo, useState } from 'react'
import { FiX } from 'react-icons/fi'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/common/Seo'
import { portfolioSeed } from '../data/content'
import { fetchPortfolioMedia } from '../services/supabaseService'
import { serviceGroups } from '../data/content'

const baseCategories = ['All', 'Wedding', 'Photography', 'Video', 'Album']
const serviceCategories = serviceGroups.map((item) => item.title)
const categories = ['All', ...Array.from(new Set([...baseCategories.slice(1), ...serviceCategories]))]

const PortfolioPage = () => {
  const [searchParams] = useSearchParams()
  const [active, setActive] = useState('All')
  const [media, setMedia] = useState(portfolioSeed)
  const [visibleCount, setVisibleCount] = useState(6)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    const service = searchParams.get('service')
    if (service) setActive(service)
  }, [searchParams])

  useEffect(() => {
    fetchPortfolioMedia().then(setMedia).catch(() => setMedia(portfolioSeed))
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 200
      if (nearBottom) setVisibleCount((prev) => prev + 3)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filtered = useMemo(() => {
    const list = active === 'All' ? media : media.filter((item) => item.category === active)
    return list.slice(0, visibleCount)
  }, [media, active, visibleCount])

  const displayTitle = active === 'All' ? 'Portfolio Gallery' : `${active} Gallery`

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <Seo title="Portfolio" description="Masonry gallery with premium previews and filtering." />
      <h1 className="font-display text-4xl text-white md:text-6xl">{displayTitle}</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setActive(cat)} className={`rounded-full px-4 py-2 text-sm ${active === cat ? 'bg-luxe-gold text-black' : 'bg-white/10 text-white'}`}>
            {cat}
          </button>
        ))}
      </div>

      {active !== 'All' && (
        <p className="mt-3 max-w-3xl text-sm text-white/70">
          Showing gallery items for {active}. If you want more images here, upload them in the Admin dashboard under this same category.
        </p>
      )}

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((item) => (
          <article key={item.id} className="group mb-4 overflow-hidden rounded-2xl border border-white/10 break-inside-avoid">
            {item.type === 'video' ? (
              <div className="relative">
                <img src={item.thumb} alt={item.title} className="w-full object-cover transition duration-500 group-hover:scale-105" />
                <button onClick={() => setPreview(item)} className="absolute inset-0 bg-black/30 text-white">Preview Video</button>
              </div>
            ) : (
              <img
                src={item.url}
                alt={item.title}
                loading="lazy"
                onClick={() => setPreview(item)}
                className="w-full cursor-zoom-in object-cover transition duration-500 group-hover:scale-105"
              />
            )}
          </article>
        ))}
      </div>

      {preview && (
        <div className="fixed inset-0 z-[120] grid place-items-center bg-black/85 p-4">
          <div className="relative max-h-[85vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/20 bg-black">
            <button onClick={() => setPreview(null)} className="absolute right-4 top-4 z-10 rounded-full bg-white/20 p-2 text-white"><FiX /></button>
            {preview.type === 'video' ? (
              <video src={preview.url} controls autoPlay className="max-h-[85vh] w-full" />
            ) : (
              <img src={preview.url} alt={preview.title} className="max-h-[85vh] w-full object-contain" />
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default PortfolioPage
