import { motion } from 'framer-motion'

type SkillGroup = {
  title: string
  items: string[]
}

const SKILL_GROUPS: SkillGroup[] = [
  { title: 'Programming Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'Java (Basics)', 'SQL (Basics)'] },
  { title: 'Frontend Libraries / Frameworks', items: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'State Management & APIs', items: ['Redux Toolkit', 'REST APIs', 'Axios/Fetch'] },
  { title: 'Tools & Platforms', items: ['Git/GitHub', 'VS Code', 'AWS Amplify'] },
  { title: 'AI & Productivity Tools', items: ['GitHub Copilot', 'Claude', 'Antigravity'] },
]

export default function AboutSection() {
  return (
    <section id="about">
      <div className="container about-grid">
        <motion.div
          className="glass-card about-card"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">About Me</span>
          <h2>Building interfaces people enjoy using</h2>
          <p>
            I'm a frontend developer with experience building modern, responsive web applications
            using React, Java and REST APIs. I like to focus on performance, accessibility and UX.
          </p>
          <p>
            I've worked on e-commerce dashboards and interactive web apps during internships and
            personal projects — always with an eye for detail and clean, maintainable code.
          </p>
        </motion.div>

        <motion.div
          className="glass-card about-card"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h4>Skills</h4>
          <div className="skill-groups">
            {SKILL_GROUPS.map((group) => (
              <div className="skill-group" key={group.title}>
                <span className="skill-group-title">{group.title}</span>
                <div className="chip-list">
                  {group.items.map((skill) => (
                    <span className="chip" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
