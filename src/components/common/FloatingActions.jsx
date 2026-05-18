import { FiArrowUp, FiMessageCircle } from 'react-icons/fi'

const FloatingActions = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        className="grid h-12 w-12 place-items-center rounded-full bg-green-500 text-white shadow-lg"
      >
        <FiMessageCircle />
      </a>
      <button onClick={scrollTop} className="grid h-12 w-12 place-items-center rounded-full bg-luxe-gold text-black shadow-lg">
        <FiArrowUp />
      </button>
    </div>
  )
}

export default FloatingActions
