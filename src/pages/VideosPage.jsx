import { useMemo, useState } from 'react'
import { FiPlay } from 'react-icons/fi'
import Seo from '../components/common/Seo'
import { portfolioSeed, videoCategories } from '../data/content'

const VideosPage = () => {
  const [category, setCategory] = useState('All')
  const [activeVideo, setActiveVideo] = useState(null)

  const videos = useMemo(() => {
    const list = portfolioSeed.filter((item) => item.type === 'video')
    return category === 'All' ? list : list.filter((item) => item.category === category)
  }, [category])

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <Seo title="Videos" description="Premium cinematic projects and wedding highlights." />
      <h1 className="font-display text-4xl text-white md:text-6xl">Video Showcase</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {videoCategories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)} className={`rounded-full px-4 py-2 text-sm ${category === cat ? 'bg-luxe-gold text-black' : 'bg-white/10 text-white'}`}>
            {cat}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <article key={video.id} className="group relative overflow-hidden rounded-2xl border border-white/10">
            <img src={video.thumb} alt={video.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
            <button onClick={() => setActiveVideo(video.url)} className="absolute inset-0 grid place-items-center bg-black/40">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-luxe-gold text-black"><FiPlay /></span>
            </button>
            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black p-4 text-white">{video.title}</div>
          </article>
        ))}
      </div>
      {activeVideo && (
        <div className="fixed inset-0 z-[120] grid place-items-center bg-black/80 p-4">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-black">
            <video src={activeVideo} controls autoPlay className="max-h-[75vh] w-full" />
            <button onClick={() => setActiveVideo(null)} className="w-full bg-white/10 py-3 text-sm text-white">Close</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default VideosPage
