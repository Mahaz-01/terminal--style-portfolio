import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './StatsPanel.css'

const StatsPanel = () => {
  const [stats, setStats] = useState({
    experience: '1+',
    projects: '10+',
    skills: '20+',
    commits: '500+',
  })

  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div
      className="stats-panel"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="stats-header">
        <span className="stats-title">System Stats</span>
        <span className="stats-time">
          {time.toLocaleTimeString()}
        </span>
      </div>

      <div className="stats-grid">
        <StatItem label="Experience" value={stats.experience} unit="years" icon="💼" />
        <StatItem label="Projects" value={stats.projects} unit="completed" icon="🚀" />
        <StatItem label="Skills" value={stats.skills} unit="mastered" icon="⚡" />
        <StatItem label="Commits" value={stats.commits} unit="pushed" icon="📝" />
      </div>

      <div className="stats-bars">
        <SkillBar skill="JavaScript" level={90} />
        <SkillBar skill="Python" level={85} />
        <SkillBar skill="React" level={88} />
        <SkillBar skill="Node.js" level={87} />
        <SkillBar skill="AWS" level={75} />
      </div>
    </motion.div>
  )
}

const StatItem = ({ label, value, unit, icon }) => (
  <motion.div
    className="stat-item"
    whileHover={{ scale: 1.05 }}
  >
    <div className="stat-icon">{icon}</div>
    <div className="stat-content">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-unit">{unit}</div>
    </div>
  </motion.div>
)

const SkillBar = ({ skill, level }) => (
  <div className="skill-bar">
    <div className="skill-info">
      <span className="skill-name">{skill}</span>
      <span className="skill-level">{level}%</span>
    </div>
    <div className="skill-progress">
      <motion.div
        className="skill-fill"
        initial={{ width: 0 }}
        animate={{ width: `${level}%` }}
        transition={{ duration: 1, delay: 0.2 }}
      />
    </div>
  </div>
)

export default StatsPanel
