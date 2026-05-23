import { FiArrowUp, FiMessageCircle } from 'react-icons/fi'
import { CONTACT_WHATSAPP_URL } from '../../utils/constants'

const FloatingActions = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={CONTACT_WHATSAPP_URL}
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
