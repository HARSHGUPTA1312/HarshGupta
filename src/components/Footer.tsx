import { RESUME_URL } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-line" aria-hidden="true" />
      <div className="container footer-inner">
        <div>
          <strong className="text-gradient">Harsh Gupta</strong>
          <div className="footer-tagline">Designed & coded with care</div>
        </div>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/harsh-gupta-826351237/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/HARSHGUPTA1312" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:harshgupta131203@gmail.com">Email</a>
          <a href="tel:+919548895796">+91 95488 95796</a>
          <a href={RESUME_URL} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div>
    </footer>
  )
}
