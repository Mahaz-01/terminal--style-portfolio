import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Terminal from './components/Terminal'
import MatrixRain from './components/MatrixRain'
import ParticleBackground from './components/ParticleBackground'
import ThemeSelector from './components/ThemeSelector'
import SoundToggle from './components/SoundToggle'
import StatsPanel from './components/StatsPanel'
import './App.css'

function App() {
  const [theme, setTheme] = useState('matrix')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [showStats, setShowStats] = useState(true)
  const [bootComplete, setBootComplete] = useState(false)

  useEffect(() => {
    // Boot sequence
    const timer = setTimeout(() => {
      setBootComplete(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`app theme-${theme}`}>
      <AnimatePresence>
        {!bootComplete && (
          <motion.div
            className="boot-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <BootSequence />
          </motion.div>
        )}
      </AnimatePresence>

      {bootComplete && (
        <>
          {theme === 'matrix' && <MatrixRain />}
          {theme === 'particles' && <ParticleBackground />}
          
          <div className="controls">
            <ThemeSelector theme={theme} setTheme={setTheme} />
            <SoundToggle soundEnabled={soundEnabled} setSoundEnabled={setSoundEnabled} />
            <button 
              className="stats-toggle"
              onClick={() => setShowStats(!showStats)}
            >
              {showStats ? '📊' : '📈'}
            </button>
          </div>

          {showStats && <StatsPanel />}

          <Terminal soundEnabled={soundEnabled} theme={theme} />
        </>
      )}
    </div>
  )
}

const BootSequence = () => {
  const [lines, setLines] = useState([])

  useEffect(() => {
    const bootLines = [
      'BIOS Version 2.1.0',
      'Initializing system...',
      'Loading kernel modules...',
      'Starting network services...',
      'Mounting file systems...',
      'Starting terminal interface...',
      'System ready.',
      '',
      'Welcome to MAHAZ OS v1.0',
    ]

    bootLines.forEach((line, index) => {
      setTimeout(() => {
        setLines(prev => [...prev, line])
      }, index * 300)
    })
  }, [])

  return (
    <div className="boot-sequence">
      {lines.map((line, index) => (
        <motion.div
          key={index}
          className="boot-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.1 }}
        >
          {line}
        </motion.div>
      ))}
      <motion.div
        className="boot-cursor"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
      >
        _
      </motion.div>
    </div>
  )
}

export default App
