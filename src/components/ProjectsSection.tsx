import { motion } from 'framer-motion'

type Project = {
  title: string
  bullets: string[]
  tags: string[]
  demoUrl?: string
}

const projects: Project[] = [
  {
    title: 'MITZVAH MONTAGE',
    tags: ['React', 'TypeScript', 'Vite', 'dnd-kit', 'Axios'],
    demoUrl: 'https://mitzvahmontage-fe-brown.vercel.app/',
    bullets: [
      'Built a multi-step montage order flow (templates, pricing, uploads, contact) with client-side validation.',
      'Implemented drag-and-drop photo reordering using dnd-kit, with EXIF-based auto-sorting by capture date (exifr).',
      'Added client-side HEIC-to-JPEG conversion (heic2any) to support iPhone photo uploads seamlessly.',
      'Integrated an authentication modal flow gating checkout, with Axios-based REST API integration and typed request/response models.',
    ],
  },
  {
    title: 'IBYOUTLET',
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'],
    bullets: [
      'Built a role-based admin dashboard to manage orders, users, and delivery status.',
      'Implemented secure REST API integration using TypeScript models for type-safe data handling.',
      'Developed responsive, reusable UI components with Tailwind CSS and Bootstrap.',
      'Managed global state using Redux Toolkit for authentication and order workflows.',
    ],
  },
  {
    title: 'ACRIMFILMS TV',
    tags: ['React', 'REST APIs', 'Responsive UI'],
    demoUrl: 'https://www.acrimfilm.tv/',
    bullets: [
      'Developed a movie streaming web application with trailers and subscription plans.',
      'Designed a fully responsive UI for browsing content across devices.',
      'Integrated REST APIs to fetch movie data, categories, and media assets.',
      'Implemented a subscription workflow for weekly, monthly, and yearly plans.',
    ],
  },

]

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="container">
        <span className="section-tag">Portfolio</span>
        <h2 className="heading">Projects</h2>
        <p className="heading-p">A selection of projects — interactive, responsive and production-ready.</p>

        <div className="projects-grid">
          {projects.map((p, idx) => (
            <motion.div
              key={p.title}
              className="project-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-card-inner">
                <div className="project-card-head">
                  <h3>{p.title}</h3>
                  {p.demoUrl ? (
                    <a className="chip chip-sm chip-outline" href={p.demoUrl} target="_blank" rel="noreferrer">Live Demo</a>
                  ) : (
                    <span className="chip chip-sm chip-outline">Live Demo</span>
                  )}
                </div>
                <ul>
                  {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                <div className="chip-list">
                  {p.tags.map((tag) => <span className="chip chip-sm" key={tag}>{tag}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
