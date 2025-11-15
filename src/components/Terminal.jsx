import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'
import CommandHandler from '../utils/CommandHandler'
import './Terminal.css'

const Terminal = ({ soundEnabled, theme }) => {
  const [output, setOutput] = useState([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [suggestions, setSuggestions] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const inputRef = useRef(null)
  const outputRef = useRef(null)
  const commandHandler = useRef(new CommandHandler())

  useEffect(() => {
    // Show welcome message
    showWelcome()
  }, [])

  useEffect(() => {
    // Auto-scroll to bottom
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [output])

  useEffect(() => {
    // Auto-complete suggestions
    if (input) {
      const cmds = commandHandler.current.getCommands()
      const matches = cmds.filter(cmd => cmd.startsWith(input.toLowerCase()))
      setSuggestions(matches)
    } else {
      setSuggestions([])
    }
  }, [input])

  const playSound = (type) => {
    if (!soundEnabled) return
    
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    if (type === 'key') {
      oscillator.frequency.value = 800
      gainNode.gain.value = 0.1
      oscillator.start()
      oscillator.stop(audioContext.currentTime + 0.05)
    } else if (type === 'enter') {
      oscillator.frequency.value = 600
      gainNode.gain.value = 0.15
      oscillator.start()
      oscillator.stop(audioContext.currentTime + 0.1)
    } else if (type === 'error') {
      oscillator.frequency.value = 200
      gainNode.gain.value = 0.2
      oscillator.start()
      oscillator.stop(audioContext.currentTime + 0.15)
    }
  }

  const showWelcome = async () => {
    const banner = `
 ███╗   ███╗ █████╗ ██╗  ██╗ █████╗ ███████╗
 ████╗ ████║██╔══██╗██║  ██║██╔══██╗╚══███╔╝
 ██╔████╔██║███████║███████║███████║  ███╔╝ 
 ██║╚██╔╝██║██╔══██║██╔══██║██╔══██║ ███╔╝  
 ██║ ╚═╝ ██║██║  ██║██║  ██║██║  ██║███████╗
 ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝`

    await typeOutput(banner, 'ascii-art')
    await typeOutput('\n🚀 Welcome to my Interactive Terminal Portfolio!', 'success')
    await typeOutput('Type "help" to see available commands or "gui" for visual mode.\n', 'info')
  }

  const typeOutput = (text, className = '') => {
    return new Promise((resolve) => {
      setIsTyping(true)
      const lines = text.split('\n')
      let currentLine = 0

      const typeNextLine = () => {
        if (currentLine < lines.length) {
          setOutput(prev => [...prev, { text: lines[currentLine], className, id: Date.now() + currentLine }])
          currentLine++
          setTimeout(typeNextLine, 30)
        } else {
          setIsTyping(false)
          resolve()
        }
      }

      typeNextLine()
    })
  }

  const addOutput = (text, className = '') => {
    setOutput(prev => [...prev, { text, className, id: Date.now() }])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    playSound('enter')
    
    const command = input.trim()
    addOutput(`mahaz@portfolio:~$ ${command}`, 'command')
    
    setHistory(prev => [...prev, command])
    setHistoryIndex(-1)
    setInput('')
    setSuggestions([])

    // Execute command
    const result = await commandHandler.current.execute(command)
    
    if (result.error) {
      playSound('error')
      addOutput(result.output, 'error')
    } else if (result.type === 'clear') {
      setOutput([])
    } else if (result.type === 'gui') {
      // Handle GUI mode
      addOutput(result.output, 'info')
    } else {
      if (result.multiline) {
        await typeOutput(result.output, result.className || '')
      } else {
        addOutput(result.output, result.className || '')
      }
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= history.length) {
          setHistoryIndex(-1)
          setInput('')
        } else {
          setHistoryIndex(newIndex)
          setInput(history[newIndex])
        }
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      if (suggestions.length === 1) {
        setInput(suggestions[0])
        setSuggestions([])
      } else if (suggestions.length > 1) {
        addOutput(`\nSuggestions: ${suggestions.join(', ')}`, 'info')
      }
    } else if (e.key !== 'Enter') {
      playSound('key')
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion)
    setSuggestions([])
    inputRef.current?.focus()
  }

  return (
    <div className="terminal-wrapper">
      <div className="terminal-container">
        <div className="terminal-header">
          <div className="terminal-buttons">
            <span className="btn close"></span>
            <span className="btn minimize"></span>
            <span className="btn maximize"></span>
          </div>
          <div className="terminal-title">
            <span className="glow-text">mahaz@portfolio</span>:~
          </div>
          <div className="terminal-stats">
            <span className="stat">⚡ {output.length} lines</span>
            <span className="stat">📝 {history.length} commands</span>
          </div>
        </div>

        <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
          <div className="output-container" ref={outputRef}>
            <AnimatePresence>
              {output.map((line, index) => (
                <motion.div
                  key={line.id}
                  className={`output-line ${line.className}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  dangerouslySetInnerHTML={{ __html: line.text }}
                />
              ))}
            </AnimatePresence>
          </div>

          <form onSubmit={handleSubmit} className="input-container">
            <span className="prompt glow-text">mahaz@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="command-input"
              autoFocus
              autoComplete="off"
              spellCheck="false"
              disabled={isTyping}
            />
            <motion.span
              className="cursor"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            >
              ▊
            </motion.span>
          </form>

          {suggestions.length > 0 && (
            <motion.div
              className="suggestions"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        <div className="terminal-footer">
          <div className="social-links">
            <a href="https://github.com/mahazasif" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/mahaz-asif" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:rajasunny9299@gmail.com">
              <FaEnvelope />
            </a>
            <a href="tel:+923455321965">
              <FaPhone />
            </a>
          </div>
          <div className="footer-text">
            Press <kbd>Tab</kbd> for autocomplete • <kbd>↑</kbd><kbd>↓</kbd> for history
          </div>
        </div>
      </div>
    </div>
  )
}

export default Terminal
