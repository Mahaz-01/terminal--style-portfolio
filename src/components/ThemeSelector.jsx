import { motion } from 'framer-motion'
import './ThemeSelector.css'

const themes = [
  { id: 'matrix', name: 'Matrix', icon: '🟢', color: '#00ff41' },
  { id: 'cyberpunk', name: 'Cyberpunk', icon: '🔵', color: '#00d9ff' },
  { id: 'retro', name: 'Retro', icon: '🟡', color: '#ffd43b' },
  { id: 'hacker', name: 'Hacker', icon: '💚', color: '#39ff14' },
  { id: 'neon', name: 'Neon', icon: '🟣', color: '#b537f2' },
  { id: 'particles', name: 'Particles', icon: '✨', color: '#00ff41' },
]

const ThemeSelector = ({ theme, setTheme }) => {
  return (
    <div className="theme-selector">
      <motion.div
        className="theme-button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        🎨
      </motion.div>
      <div className="theme-dropdown">
        {themes.map((t) => (
          <motion.button
            key={t.id}
            className={`theme-option ${theme === t.id ? 'active' : ''}`}
            onClick={() => setTheme(t.id)}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            style={{ '--theme-color': t.color }}
          >
            <span className="theme-icon">{t.icon}</span>
            <span className="theme-name">{t.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export default ThemeSelector
