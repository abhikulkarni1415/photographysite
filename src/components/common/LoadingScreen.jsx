import { motion } from 'framer-motion'

const LoadingScreen = () => (
  <motion.div
    className="fixed inset-0 z-[100] grid place-items-center bg-[#070707]"
    initial={{ opacity: 1 }}
    animate={{ opacity: 0 }}
    transition={{ delay: 1.1, duration: 0.7 }}
  >
    <motion.div
      className="h-16 w-16 rounded-full border-2 border-luxe-gold border-t-transparent"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </motion.div>
)

export default LoadingScreen
