import { motion, useMotionValue } from 'framer-motion'
import { useEffect } from 'react'

const CustomCursor = () => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useEffect(() => {
    const onMove = (event) => {
      x.set(event.clientX - 12)
      y.set(event.clientY - 12)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y])

  return (
    <motion.div
      className="pointer-events-none fixed z-[99] hidden h-6 w-6 rounded-full border border-luxe-gold/90 bg-luxe-gold/20 backdrop-blur md:block"
      style={{ x, y }}
    />
  )
}

export default CustomCursor
