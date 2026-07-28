import type { FormEvent } from 'react'
import { motion } from 'framer-motion'

export default function ContactSection() {
  return (
    <section id="contact">
      <div className="container">
        <span className="section-tag">Get in touch</span>
        <h2 className="heading">Contact</h2>
        <p className="heading-p">Feel free to reach out — I usually reply within a few days.</p>

        <motion.form
          className="glass-card contact-form"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault()
            alert('Thanks! Message sent (demo).')
          }}
        >
          <div className="form-row">
            <div className="form-field">
              <label>Name</label>
              <input className="input" type="text" placeholder="Your name" required />
            </div>
            <div className="form-field">
              <label>Email</label>
              <input className="input" type="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div className="form-field">
            <label>Message</label>
            <textarea className="input" rows={6} placeholder="Say hi..." required />
          </div>
          <button className="btn btn-primary" type="submit">Send message</button>
        </motion.form>
      </div>
    </section>
  )
}
