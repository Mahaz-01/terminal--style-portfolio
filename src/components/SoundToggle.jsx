import { motion } from 'framer-motion'
import './SoundToggle.css'

const SoundToggle = ({ soundEnabled, setSoundEnabled }) => {
  return (
    <motion.button
      className="sound-toggle"
      onClick={() => setSoundEnabled(!soundEnabled)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {soundEnabled ? '🔊' : '🔇'}
    </motion.button>
  )
}

export default SoundToggle
