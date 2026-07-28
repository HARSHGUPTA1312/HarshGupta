import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import TechMarquee from './components/TechMarquee'
import AboutSection from './components/AboutSection'
import WhatIDoSection from './components/WhatIDoSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import EducationSection from './components/EducationSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app-root">
      <div className="bg-glow" aria-hidden="true">
        <span className="orb orb-violet" />
        <span className="orb orb-cyan" />
        <span className="orb orb-pink" />
      </div>
      <Navbar />
      <main>
        <HeroSection />
        <TechMarquee />
        <AboutSection />
        <WhatIDoSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
