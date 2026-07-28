import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'

type Experience = {
  company: string
  role: string
  range: string
  location: string
  bullets: string[]
}

const data: Experience[] = [
  {
    company: 'Exiliensoft Digital',
    role: 'Frontend Developer',
    range: 'Sep 2025 – Present',
    location: 'Noida, Uttar Pradesh',
    bullets: [
      'Built and optimized responsive, high-performance web applications using React.js, JavaScript (ES6+), HTML5, and CSS3.',
      'Converted Figma/UI designs into pixel-perfect, reusable UI components following modern frontend best practices.',
      'Implemented RESTful API integrations using Axios/Fetch for dynamic data handling and seamless backend communication.',
      'Improved application performance through code optimization, component reusability, lazy loading, and state management.',
      'Collaborated with designers, backend developers, and QA teams in an Agile/Scrum environment to deliver scalable features.',
    ],
  },
  {
    company: 'UXDLAB Software',
    role: 'Software Engineer',
    range: 'Jan 2025 – Jun 2025',
    location: 'Noida, Uttar Pradesh',
    bullets: [
      'Assisted in developing interactive web interfaces using HTML5, CSS3, JavaScript, and React.js.',
      'Worked on implementing responsive layouts and reusable components to support multiple screen sizes.',
      'Integrated frontend components with REST APIs and handled dynamic data rendering.',
      'Fixed UI bugs, improved code quality, and enhanced user experience through regular refactoring.',
      'Collaborated with mentors and team members to understand Agile development practices and sprint-based delivery.',
    ],
  },
]

export default function ExperienceSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.8', 'end 0.4'],
  })

  return (
    <section id="experience">
      <div className="container">
        <span className="section-tag">Career</span>
        <h2 className="heading">Experience</h2>
        <p className="heading-p">Where I've applied what I've learned in real teams and real products.</p>

        <div className="timeline" ref={trackRef}>
          <div className="timeline-track" aria-hidden="true">
            <motion.div className="timeline-fill" style={{ scaleY: scrollYProgress }} />
          </div>

          {data.map((exp, idx) => (
            <motion.div
              key={exp.company}
              className="timeline-item"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <div className="timeline-dot" />
              <div className="glass-card timeline-card">
                <h3>{exp.company}</h3>
                <span className="muted">{exp.role} · {exp.range} | {exp.location}</span>
                <ul>
                  {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
