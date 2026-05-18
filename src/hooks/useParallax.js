import { useEffect, useState } from 'react'

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export const useParallax = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2
      const y = (event.clientY / window.innerHeight - 0.5) * 2
      setOffset({ x: clamp(x, -1, 1), y: clamp(y, -1, 1) })
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return offset
}
