import { motion } from 'framer-motion'
import { RESUME_URL } from '../config'
import CountUp from './CountUp'

const STATS = [
  { target: 1.5, decimals: 1, suffix: '+', label: 'Years experience' },
  { target: 10, decimals: 0, suffix: '+', label: 'Projects shipped' },
  { target: 2, decimals: 0, suffix: '', label: 'Companies worked with' },
]

export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner container">
        <motion.span
          className="eyebrow"
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          👋 Available for new opportunities
        </motion.span>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          Hi, I'm <span className="text-gradient">Harsh Gupta</span>
          <br />
          I craft modern <span className="text-gradient">frontend experiences</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          I build fast, responsive web apps with React, TypeScript and thoughtful UI/UX —
          bringing interfaces to life with subtle motion and pixel-level care.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <a className="btn btn-primary" href="#projects">View my work</a>
          <a className="btn btn-ghost" href={RESUME_URL} target="_blank" rel="noreferrer">Download Resume</a>
          <a className="btn btn-ghost" href="#contact">Get in touch</a>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
        >
          {STATS.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <span className="hero-stat-value text-gradient">
                <CountUp target={stat.target} decimals={stat.decimals} suffix={stat.suffix} />
              </span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
