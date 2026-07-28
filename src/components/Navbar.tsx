import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { RESUME_URL } from '../config'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 860) setOpen(false) }
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="navbar-inner container">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src="/PS%20photo1.jpg" alt="Harsh Gupta" />
          <span>
            <span className="brand-name">Harsh Gupta</span>
            <span className="brand-role">Frontend Developer</span>
          </span>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-expanded={open}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <div className="nav-cta-group">
            <a className="btn btn-ghost nav-cta" href={RESUME_URL} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Resume</a>
            <a className="btn btn-primary nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk</a>
          </div>
        </nav>

        <motion.button
          className={`hamburger ${open ? 'is-active' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          whileTap={{ scale: 0.9 }}
        >
          <span />
          <span />
          <span />
        </motion.button>
      </div>
    </header>
  )
}
