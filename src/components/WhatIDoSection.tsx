import { motion } from 'framer-motion'

type Service = {
  title: string
  desc: string
  icon: JSX.Element
}

const ICON_PROPS = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

const SERVICES: Service[] = [
  {
    title: 'Frontend Development',
    desc: 'Building responsive, high-performance web apps with React, TypeScript and modern JavaScript.',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 21h8" />
      </svg>
    ),
  },
  {
    title: 'UI/UX Implementation',
    desc: 'Converting Figma designs into pixel-perfect, reusable components with clean, maintainable code.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z" />
      </svg>
    ),
  },
  {
    title: 'API Integration',
    desc: 'Wiring frontends to REST APIs with Axios/Fetch, typed models, and resilient error handling.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" />
      </svg>
    ),
  },
  {
    title: 'Performance Optimization',
    desc: 'Improving load times and UX through code-splitting, lazy loading, and state management best practices.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M13 3L4 14h6l-1 7 9-11h-6l1-7z" />
      </svg>
    ),
  },
]

export default function WhatIDoSection() {
  return (
    <section id="what-i-do">
      <div className="container">
        <span className="section-tag">What I Do</span>
        <h2 className="heading">How I can help</h2>
        <p className="heading-p">A quick snapshot of where I focus my time as a frontend developer.</p>

        <div className="services-grid">
          {SERVICES.map((s, idx) => (
            <motion.div
              key={s.title}
              className="glass-card service-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              whileHover={{ y: -6 }}
            >
              <span className="service-icon text-gradient">{s.icon}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
