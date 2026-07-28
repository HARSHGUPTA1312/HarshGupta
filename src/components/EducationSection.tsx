import { motion } from 'framer-motion'

type Education = {
  school: string
  degree: string
  range: string
  location: string
  score: string
}

const data: Education[] = [
  {
    school: 'R.D. Engineering College',
    degree: 'Bachelor of Technology (B.Tech)',
    range: 'July 2020 – July 2024',
    location: 'Ghaziabad, Uttar Pradesh',
    score: 'CGPA: 7.1 / 10.0',
  },
  {
    school: 'CBSE',
    degree: 'Senior Secondary (Class XII)',
    range: 'May 2020',
    location: 'Ghaziabad, Uttar Pradesh',
    score: 'Percentage: 82%',
  },
]

export default function EducationSection() {
  return (
    <section id="education">
      <div className="container">
        <span className="section-tag">Background</span>
        <h2 className="heading">Education</h2>

        <div className="education-grid">
          {data.map((edu, idx) => (
            <motion.div
              key={edu.school}
              className="glass-card education-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <h4>{edu.school}</h4>
              <p className="muted">{edu.degree}</p>
              <p className="muted">{edu.range} | {edu.location}</p>
              <span className="chip chip-sm">{edu.score}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
